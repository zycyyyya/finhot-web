// 数据工作流的提交推送契约。
//
// 背景：一轮运行要跑十几到二十分钟，期间只要有人往 main 推过东西，结束时
// 裸的 `git push` 必然被拒（! [rejected] ... fetch first），整轮取数、
// API 配额和 LLM token 全部作废，而且只有最后一步报红，容易被误读成取数故障。
// 这里锁住"必须走带重试的脚本"和几个曾经验证过的实现细节。
const assert = require('assert');
const fs = require('fs');
const path = require('path');

const root = path.join(__dirname, '..');
const workflow = fs.readFileSync(path.join(root, '.github/workflows/update.yml'), 'utf8');
const scriptPath = path.join(root, 'scripts/ci-push.sh');

assert.ok(fs.existsSync(scriptPath), 'scripts/ci-push.sh 必须存在');
const scriptBuf = fs.readFileSync(scriptPath);
const script = scriptBuf.toString('utf8');

// 工作流里不允许再出现直接调用的 `git push`——推送逻辑全部收在重试脚本里，
// 分散写两遍就会有一处漏掉重试（这次就是两处都漏）。
const barePushLines = workflow
  .split('\n')
  .map((line, i) => ({ line: line.trim(), no: i + 1 }))
  .filter(({ line }) => /^git push\b/.test(line));
assert.deepStrictEqual(
  barePushLines.map(x => `L${x.no}: ${x.line}`),
  [],
  'update.yml 里不能有裸 git push，必须走 scripts/ci-push.sh'
);

assert.ok(
  workflow.includes('bash scripts/ci-push.sh "chore: update finhot data"'),
  '数据提交必须调用 ci-push.sh'
);
assert.ok(
  workflow.includes('bash scripts/ci-push.sh "chore: persist finhot alert state"'),
  '失败态的 alert state 提交也必须调用 ci-push.sh'
);

// 重试必须是"--移动提交"而不是 merge/rebase：
// merge 需要共同祖先，而 actions/checkout 默认 depth=1，浅克隆下直接
// unrelated histories；rebase 遇到 data.js 这种整文件重写的产物更难收拾。
assert.ok(
  /git reset --mixed FETCH_HEAD/.test(script),
  '重试必须用 reset --mixed，让 index 跟随远端最新的树'
);
assert.ok(
  !/git reset --soft/.test(script),
  '不能用 reset --soft：index 会停在旧树，提交时等于删掉别人这期间新推的文件（实测输出 delete mode 100644）'
);
assert.ok(
  !/git (merge|rebase) /.test(script),
  '不要用 merge/rebase 处理竞态，浅克隆下不可靠'
);

// 非竞态失败（权限、仓库不存在、hook 拒绝）重试没有意义，必须早退。
assert.ok(
  /rejected\|fetch first\|non-fast-forward/.test(script),
  '必须区分竞态与非竞态失败，只对竞态重试'
);
assert.ok(
  /non-race reason/.test(script),
  '非竞态失败要有明确的早退分支'
);

// 远端已经包含相同内容时要正常返回，不制造空提交。
assert.ok(
  /remote already contains these data files/.test(script),
  '重试时需要判断远端是否已含相同内容'
);

// CI 是 Linux runner，CRLF 会让 bash 报 `\r: command not found`。
assert.ok(
  !scriptBuf.includes(Buffer.from('\r\n')),
  'ci-push.sh 必须是 LF 换行，否则 CI 上 bash 无法执行'
);

// === 分支隔离 ===
// 旧实现写死 `git push origin HEAD:main`：只要 workflow 跑在分支上（手动 dispatch
// 到实验分支、往分支推代码触发的构建），这轮生成的数据就会被直接盖到 main，
// 分支隔离形同虚设。目标分支必须来自「显式指定 > 当前分支」，绝不默认 main。
// 判据只看可执行行：注释里要允许写明旧实现长什么样，否则注释一改就被迫改断言。
const scriptCode = script
  .split('\n')
  .filter(line => !/^\s*#/.test(line))
  .join('\n');

assert.ok(
  !/git push origin HEAD:main/.test(scriptCode),
  '推送目标不能写死 main，否则分支上跑的 workflow 会覆盖线上数据'
);
assert.ok(
  !/git fetch --depth=1 origin main\b/.test(scriptCode),
  '竞态重试也必须 fetch 同一个目标分支，不能固定拉 main'
);
assert.ok(
  /CI_PUSH_BRANCH/.test(scriptCode) && /git rev-parse --abbrev-ref HEAD/.test(scriptCode),
  '目标分支必须支持显式指定（CI_PUSH_BRANCH），并默认取当前分支'
);
assert.ok(
  /git push origin "HEAD:\$\{TARGET\}"/.test(scriptCode),
  '推送必须指向解析出来的 TARGET'
);
assert.ok(
  /git fetch --depth=1 origin "\$\{TARGET\}"/.test(scriptCode),
  '重试必须 fetch 同一个 TARGET，否则会把提交挪到别的分支上'
);
assert.ok(
  /refs\/pull\/\*/.test(scriptCode),
  'PR / tag 引用不可写，必须直接拒绝而不是猜一个分支'
);

// 行为级回归：真的建一个裸远端跑一遍。只做静态断言挡不住「注释改了、命令没改」。
const { spawnSync } = require('child_process');
const os = require('os');

function toolAvailable(cmd, args) {
  const r = spawnSync(cmd, args, { encoding: 'utf8' });
  return !r.error && r.status === 0;
}

if (toolAvailable('bash', ['-c', 'exit 0']) && toolAvailable('git', ['--version'])) {
  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'finhot-ci-push-'));
  const remote = path.join(tmp, 'remote.git');
  const work = path.join(tmp, 'work');
  const run = (cmd, args, cwd) => {
    const r = spawnSync(cmd, args, { cwd, encoding: 'utf8' });
    if (r.error) assert.fail(`${cmd} 无法执行：${r.error.message}`);
    if (r.status !== 0) {
      assert.fail(`${cmd} ${args.join(' ')} 失败：${(r.stderr || r.stdout || '').trim()}`);
    }
    return (r.stdout || '').trim();
  };

  try {
    run('git', ['init', '--bare', '-b', 'main', remote], tmp);
    run('git', ['init', '-b', 'main', work], tmp);
    run('git', ['remote', 'add', 'origin', remote], work);
    // 脚本自己会写 user.name/email，但签名与换行策略得先在仓库里关掉，
    // 否则本机全局配置会让这次提交直接失败，测的就不是脚本本身了。
    run('git', ['config', 'commit.gpgsign', 'false'], work);
    run('git', ['config', 'core.autocrlf', 'false'], work);

    // 夹具文件名刻意不用 data.js：post-check.js 靠扫描测试源码里的生成物特征
    // 决定生成后复检范围，写了 data.js 会把本文件误判成「读生成物」，
    // 连带把纯源码测试拉进每轮生成后的复检里。脚本对文件名没有任何假设。
    fs.writeFileSync(path.join(work, 'payload.txt'), 'v1\n');
    run('git', ['add', 'payload.txt'], work);
    run('git', ['-c', 'user.name=t', '-c', 'user.email=t@example.com', 'commit', '-m', 'init'], work);
    run('git', ['push', 'origin', 'main'], work);
    const mainSha = run('git', ['rev-parse', 'HEAD'], work);

    run('git', ['checkout', '-b', 'feature-x'], work);
    fs.writeFileSync(path.join(work, 'payload.txt'), 'v2\n');

    // 用仓库里的真实内容落一份 LF 副本再执行：本机 autocrlf 可能把工作区脚本
    // 变成 CRLF，喂给 bash 会直接 `\r: command not found`，那是环境问题不是回归。
    const scriptCopy = path.join(tmp, 'ci-push.sh');
    fs.writeFileSync(scriptCopy, scriptBuf.toString('utf8').replace(/\r\n/g, '\n'));

    const env = { ...process.env };
    delete env.CI_PUSH_BRANCH;
    delete env.GITHUB_REF;
    delete env.GITHUB_REF_NAME;
    const pushed = spawnSync('bash', [scriptCopy.replace(/\\/g, '/'), 'chore: test', 'payload.txt'], {
      cwd: work,
      encoding: 'utf8',
      env,
    });
    assert.strictEqual(
      pushed.status,
      0,
      `ci-push.sh 应推送成功：\n${pushed.stdout || ''}\n${pushed.stderr || ''}`
    );

    const refs = Object.fromEntries(
      run('git', ['ls-remote', '--heads', 'origin'], work)
        .split('\n')
        .filter(Boolean)
        .map(line => {
          const [sha, ref] = line.split('\t');
          return [ref.replace('refs/heads/', ''), sha];
        })
    );
    assert.ok(refs['feature-x'], '生成数据必须推回当前分支 feature-x');
    assert.strictEqual(
      refs.main,
      mainSha,
      '分支上的运行绝不能改动 main（旧实现会把数据直接盖到 main）'
    );
  } finally {
    fs.rmSync(tmp, { recursive: true, force: true });
  }
} else {
  console.warn('跳过 ci-push.sh 行为测试：本机缺少 bash 或 git');
}

// 必须真解析 YAML，不能只看字符串。
// 2026-11-12 把一处 run 从 block scalar 改成单行时写了
//   run: bash scripts/ci-push.sh "chore: persist ..." data/alert-state.json
// YAML 的 plain scalar 里「冒号 + 空格」是禁止的，整行被当成映射，
// 结果是 bad indentation of a mapping entry，整个 workflow 文件失效：
// 定时任务全部停跑，workflow_dispatch 接口报 422
// "Workflow does not have 'workflow_dispatch' trigger"。
// 正则永远盖不住这类错误，必须交给解析器。实测旧版解析报 (161:44)。
const yaml = require('js-yaml');

const workflows = ['update.yml', 'enrich.yml', 'watchdog.yml'];
workflows.forEach(name => {
  const file = path.join(root, '.github/workflows', name);
  const raw = fs.readFileSync(file, 'utf8');
  let doc;
  try {
    doc = yaml.load(raw);
  } catch (e) {
    assert.fail(`.github/workflows/${name} YAML 解析失败：${e.message.split('\n')[0]}`);
  }
  assert.ok(doc && typeof doc === 'object', `${name} 解析结果必须是对象`);
  const on = doc.on || doc[true];
  assert.ok(on && typeof on === 'object', `${name} 的 on 必须可解析为映射`);
  // 注意用 "键是否存在" 而不是 assert.ok(on.workflow_dispatch)：
  // `workflow_dispatch:` 后面没有配置任何输入，解析出来是 null，
  // 用真值判断会把一个完全正常的 workflow 判成失败。
  assert.ok(
    Object.prototype.hasOwnProperty.call(on, 'workflow_dispatch'),
    `${name} 必须保留 workflow_dispatch，否则无法手动补跑`
  );
  // update.yml 定要靠 schedule 定时跑，触发器丢了就等于站点停更。
  if (name === 'update.yml') {
    assert.ok(
      Object.prototype.hasOwnProperty.call(on, 'schedule'),
      'update.yml 必须保留 schedule 触发器'
    );
  }
  assert.ok(doc.jobs && Object.keys(doc.jobs).length > 0, `${name} 必须有 job`);

  // 每个 step 的 run 必须是可执行字符串，而不是被 YAML 切碎的映射。
  Object.entries(doc.jobs).forEach(([jobId, job]) => {
    (job.steps || []).forEach((step, i) => {
      if (step.run === undefined) return;
      assert.strictEqual(
        typeof step.run, 'string',
        `${name} ${jobId} 第 ${i + 1} 个 step 的 run 被解析成了 ${typeof step.run}，` +
        '单行 run 里不要出现「冒号+空格」'
      );
    });
  });
});

// === 生成后复检范围 ===
// 生成后重跑整包 npm run check 是白跑（16 个测试文件全只读源码），
// 但写死「只跑 macro.test.js」会在新增读生成物的测试时静默漏检。
// 所以范围必须由 scripts/post-check.js 扫描得出，这里锁住它的行为。
const postCheck = require(path.join(root, 'scripts/post-check.js'));

const sensitive = postCheck.findGenerationSensitiveTests().map(f => path.basename(f));
assert.ok(
  sensitive.length > 0,
  '生成后复检必须至少覆盖一个测试；扫不到说明 GENERATED_PATTERNS 漏了新路径'
);
assert.ok(
  sensitive.includes('macro.test.js'),
  `macro.test.js 读 data/macro.json，必须在生成后复检范围内（实际：${sensitive.join(', ') || '空'}）`
);

// 注释里提到 data.js 不算读生成物，否则 core/ci-workflow 这类纯源码测试会被误拉进来。
assert.strictEqual(
  postCheck.stripComments('const a = 1; // 真实样本（线上 data.js）\n/* data/alert-state.json */'),
  'const a = 1; \n'
);
// 同一件事在 CRLF 下也必须成立：本机 core.autocrlf=true 会把 LF 检出成 CRLF，
// 而 `.` 不匹配 \r，行注释正则会整体失配 → 注释剥不掉 → 纯源码测试被误判。
// CI 是 Linux（LF），这条只有 Windows 检出才会暴露，所以必须显式锁住。
assert.strictEqual(
  postCheck.stripComments('const a = 1; // 线上 data.js\r\nconst b = 2;\r\n'),
  'const a = 1; \nconst b = 2;\n'
);
assert.ok(
  postCheck.findGenerationSensitiveTests().every(f => path.basename(f) !== 'ci-workflow.test.js'),
  'ci-workflow.test.js 只读 workflow 与脚本，不该被算作读生成物'
);

const postCheckStep = (yaml.load(workflow).jobs.update.steps || [])
  .find(step => step.id === 'post-check');
assert.ok(postCheckStep, 'update.yml 必须保留 id 为 post-check 的步骤');
assert.ok(
  typeof postCheckStep.run === 'string' && postCheckStep.run.includes('scripts/post-check.js'),
  `生成后复检必须调用 scripts/post-check.js（实际：${JSON.stringify(postCheckStep.run)}）`
);

// === 采集与富化拆分 ===
// 采集（update.yml）必须恒定 cached：模型单次调用 12–21 秒，一轮 full 上百次请求，
// 绑在一起会让「今天有没有新资讯」等上十几分钟。
// 一旦有人把条件表达式写回来，拆分就失效了，而且从 workflow 表面看不出任何异常。
const updateDoc = yaml.load(workflow);
const updateFetchStep = (updateDoc.jobs.update.steps || []).find(step => step.id === 'fetch');
assert.ok(updateFetchStep, 'update.yml 必须保留 id 为 fetch 的步骤');
assert.strictEqual(
  updateFetchStep.env.FINHOT_ANALYSIS_MODE,
  'cached',
  `update.yml 的采集步骤必须恒定 cached（实际：${JSON.stringify(updateFetchStep.env.FINHOT_ANALYSIS_MODE)}）`
);
assert.ok(
  !/FINHOT_ANALYSIS_MODE:\s*\$\{\{/.test(workflow),
  'update.yml 不允许把模式写回条件表达式——那等于把采集和富化重新绑在一起'
);

const enrichPath = path.join(root, '.github/workflows/enrich.yml');
assert.ok(fs.existsSync(enrichPath), 'enrich.yml 必须存在（LLM 富化已从采集里拆出）');
const enrichRaw = fs.readFileSync(enrichPath, 'utf8');
const enrichDoc = yaml.load(enrichRaw);
const enrichFetchStep = (enrichDoc.jobs.enrich.steps || []).find(step => step.id === 'fetch');
assert.ok(enrichFetchStep, 'enrich.yml 必须有 id 为 fetch 的步骤');
assert.strictEqual(
  enrichFetchStep.env.FINHOT_ANALYSIS_MODE,
  'full',
  'enrich.yml 必须跑 full，否则模型分/综述/AI 分析永远不会刷新'
);
assert.ok(
  enrichRaw.includes('bash scripts/ci-push.sh "chore: enrich finhot data with LLM"'),
  'enrich.yml 的数据提交必须走 ci-push.sh'
);

// AI 分析专用渠道的三个 secret 必须同时注入。少了 BASE_URL 时
// resolveAnalysisChannels 会跳过该渠道——功能不会坏，但配了等于没配，
// 而日志只有一行告警，很容易被忽略；这里锁住「要么三个都注入，要么都不注入」。
const analysisEnvKeys = [
  'FINHOT_LLM_ANALYSIS_API_KEY',
  'FINHOT_LLM_ANALYSIS_BASE_URL',
  'FINHOT_LLM_ANALYSIS_MODEL',
];
const injectedAnalysis = analysisEnvKeys.filter(k => k in (enrichFetchStep.env || {}));
assert.ok(
  injectedAnalysis.length === 0 || injectedAnalysis.length === analysisEnvKeys.length,
  `AI 分析专用渠道必须三个变量同时注入（当前只注入 ${injectedAnalysis.join(', ') || '无'}）；`
  + '缺 BASE_URL 会被静默跳过'
);
if (injectedAnalysis.length === analysisEnvKeys.length) {
  assert.ok(
    /secrets\.FINHOT_LLM_ANALYSIS_API_KEY/.test(enrichFetchStep.env.FINHOT_LLM_ANALYSIS_API_KEY),
    '分析渠道的 key 必须来自 secret，不能硬编码进 workflow'
  );
}
assert.ok(
  !/^\s*git push\b/m.test(enrichRaw),
  'enrich.yml 里不能有裸 git push'
);
assert.ok(
  (enrichDoc.jobs.enrich.steps || []).some(step => typeof step.run === 'string' && step.run.includes('scripts/post-check.js')),
  'enrich.yml 生成后也要跑 post-check'
);
assert.strictEqual(
  enrichDoc.concurrency.group,
  'finhot-llm-enrich',
  'enrich.yml 不能和采集共用 concurrency 分组，否则富化会把采集堵在队列里'
);
assert.notStrictEqual(
  enrichDoc.concurrency.group,
  updateDoc.concurrency.group,
  '两个 workflow 的 concurrency 分组必须不同'
);

console.log('ci-workflow tests passed');
