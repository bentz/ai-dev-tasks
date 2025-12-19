#!/usr/bin/env node

const fs = require('fs');
const path = require('path');

const cwd = process.cwd();
const templateDir = path.join(__dirname, '..', 'tasks');
const targetDir = path.join(cwd, 'tasks');

function copyRecursiveSync(src, dest) {
  const exists = fs.existsSync(src);
  const stats = exists && fs.statSync(src);
  const isDirectory = exists && stats.isDirectory();
  if (isDirectory) {
    if (!fs.existsSync(dest)) {
      fs.mkdirSync(dest);
    }
    fs.readdirSync(src).forEach((childItemName) => {
      copyRecursiveSync(path.join(src, childItemName), path.join(dest, childItemName));
    });
  } else {
    fs.copyFileSync(src, dest);
  }
}

console.log('正在初始化 ai-dev-tasks...');

try {
  // 1. 复制 tasks 下的内容（包括 items）
  if (fs.existsSync(templateDir)) {
    copyRecursiveSync(templateDir, targetDir);
    console.log('✅ 已创建 tasks 目录及其内容');
  } else {
    console.error('❌ 找不到模板目录:', templateDir);
    process.exit(1);
  }

  // 2. 创建空目录 tasks/workers
  const workersDir = path.join(targetDir, 'workers');
  if (!fs.existsSync(workersDir)) {
    fs.mkdirSync(workersDir);
    console.log('✅ 已创建 tasks/workers 目录');
  }

  // 3. 创建空文件 tasks/queue.md
  const queueFile = path.join(targetDir, 'queue.md');
  if (!fs.existsSync(queueFile)) {
    fs.writeFileSync(queueFile, '');
    console.log('✅ 已创建 tasks/queue.md 文件');
  }

  console.log('\n🎉 初始化完成！');
  console.log('你可以根据 README.md 中的说明开始使用。');
} catch (err) {
  console.error('❌ 初始化失败:', err.message);
  process.exit(1);
}
