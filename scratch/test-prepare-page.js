const fs = require('fs');

const html = fs.readFileSync('prepare.html', 'utf8');

console.log('Best order section exists:', html.includes('id="best-order-placement"'));
console.log('First-Priority Checklist exists:', html.includes('First-Priority Problems Checklist'));
console.log('Part 23 theory section exists:', html.includes('id="part-23-must-know-theory"'));

let missing = 0;
for (let i = 1; i <= 15; i++) {
  if (!html.includes('THEORY Q' + i)) {
    console.error('Missing THEORY Q' + i);
    missing++;
  }
}

if (missing === 0) {
  console.log('SUCCESS: All 15 Must-Know Theory Questions are present in prepare.html!');
} else {
  console.error(`FAILED: ${missing} theory questions missing.`);
}
