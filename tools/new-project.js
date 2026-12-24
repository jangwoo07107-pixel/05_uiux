// 새 프로젝트 시작 파일 만들기
//   node tools\new-project.js <만들 폴더>
// <폴더>\guide\ (가이드 복사본) 와 <폴더>\index.html (랜딩 시작 화면)을 만든다.
const fs = require('fs');
const path = require('path');

const target = process.argv[2];
if (!target) {
  console.error('사용법: node tools\\new-project.js <만들 폴더>');
  process.exit(1);
}
const dest = path.resolve(target);
const guide = path.join(__dirname, '..', 'guide');
const index = path.join(dest, 'index.html');
const guideCopy = path.join(dest, 'guide');

// 이미 작업한 파일을 덮어쓰지 않는다
for (const p of [index, guideCopy]) {
  if (fs.existsSync(p)) {
    console.error(`이미 있어서 멈춥니다: ${p}`);
    process.exit(1);
  }
}

fs.mkdirSync(dest, { recursive: true });
fs.cpSync(guide, guideCopy, { recursive: true });
const html = fs.readFileSync(path.join(guide, 'starter', 'landing.html'), 'utf8')
  .replace(/(href|src)="\.\.\//g, '$1="guide/');
fs.writeFileSync(index, html);

console.log(`만들었습니다: ${index}`);
console.log('VS Code에서 index.html을 Live Server로 열고 [대괄호] 문구를 바꾸세요.');
