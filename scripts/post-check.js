'use strict';

// === 生成后复检：只跑「会被生成物影响」的测试 ===
//
// 为什么不能整包重跑：`npm run check` 里 16 个测试文件全部只读源码
// （index.html / daily.html / styles.css / scripts/*.js / .github/workflows/*.yml），
// 而 `npm run fetch` 只重写 data.js、data/*.json 和 reports/*.json —— 两者没有交集。
// 也就是说生成后的整包复检里，除了读 data/macro.json 的那一个，其余 15 个
// 无论生成结果对错都会给出同样的结论，纯属白跑（实测约 4 秒）。
//
// 但也不能靠"我记得只有 macro.test.js"来写死：以后新增一个读生成物的测试，
// 写死就会静默漏检。所以这里**扫描测试源码**决定跑哪些，并在扫不到任何测试时
// 退化成整包重跑 + 显式告警 —— 宁可慢，也不能悄悄变成空跑。

const fs = require('fs');
const path = require('path');
const { spawnSync } = require('child_process');

const ROOT = path.join(__dirname, '..');
const TESTS_DIR = path.join(ROOT, 'tests');

// 生成物特征：fetch.js 会重写 data.js、板块专用精简载荷、data/ 下的 json、reports/ 下的 json。
// 用 path.join(root, 'data', 'macro.json') 这种写法也能命中 'data'。
const GENERATED_PATTERNS = [
  /data\.js/,
  /data-home\.js/,
  /data-daily\.js/,
  /data-health\.js/,
  /['"]data['"]/,
  /['"]reports['"]/,
  /reports\//,
];

/**
 * 去掉行注释与块注释，避免把「注释里提到 data.js」当成真的读了生成物。
 *
 * 必须先归一换行：本机 core.autocrlf=true 会把仓库里的 LF 检出成 CRLF，
 * 而 `.` 不匹配 \r，行注释正则 /(^|[^:])\/\/.*$/ 在行尾有 CR 时整体失配，
 * 注释就剥不掉了 —— 结果是「注释里提到生成物」的纯源码测试被误判成读生成物。
 * CI（Linux，LF）不会暴露这个问题，只有 Windows 检出才会。
 */
function stripComments(source) {
  return String(source)
    .replace(/\r\n?/g, '\n')
    .replace(/\/\*[\s\S]*?\*\//g, '')
    .split('\n')
    .map(line => line.replace(/(^|[^:])\/\/.*$/, '$1'))
    .join('\n');
}

/** 返回会受生成物影响的测试文件（绝对路径），按文件名排序。 */
function findGenerationSensitiveTests() {
  if (!fs.existsSync(TESTS_DIR)) return [];
  return fs.readdirSync(TESTS_DIR)
    .filter(name => name.endsWith('.test.js'))
    .sort()
    .map(name => path.join(TESTS_DIR, name))
    .filter(file => {
      const code = stripComments(fs.readFileSync(file, 'utf8'));
      return GENERATED_PATTERNS.some(pattern => pattern.test(code));
    });
}

function runNode(args, label) {
  console.error(`[post-check] ${label}`);
  const result = spawnSync(process.execPath, args, { cwd: ROOT, stdio: 'inherit' });
  if (result.error) throw result.error;
  return result.status === null ? 1 : result.status;
}

function runNpmTest() {
  console.error('[post-check] fallback: npm test');
  const npm = process.platform === 'win32' ? 'npm.cmd' : 'npm';
  const result = spawnSync(npm, ['test'], { cwd: ROOT, stdio: 'inherit', shell: process.platform === 'win32' });
  if (result.error) throw result.error;
  return result.status === null ? 1 : result.status;
}

function main() {
  const selected = findGenerationSensitiveTests();
  if (selected.length === 0) {
    console.error('[post-check] ⚠️ 没有扫到任何读取生成物的测试，退化为整包重跑。');
    console.error('[post-check] ⚠️ 如果这是预期的，请检查 GENERATED_PATTERNS 是否漏了新路径。');
    process.exit(runNpmTest());
  }
  console.error(`[post-check] 生成后复检范围（${selected.length} 个）：`
    + selected.map(file => path.basename(file)).join(', '));
  for (const file of selected) {
    const status = runNode([file], path.basename(file));
    if (status !== 0) {
      console.error(`[post-check] ❌ ${path.basename(file)} 失败（exit ${status}）`);
      process.exit(status);
    }
  }
  console.error('[post-check] ✅ 通过');
}

module.exports = { findGenerationSensitiveTests, stripComments, GENERATED_PATTERNS };

if (require.main === module) main();
