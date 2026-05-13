import fs from 'fs';

const html = fs.readFileSync('afl.html', 'utf8');

const navs = html.match(/<a[^>]*>(.*?)<\/a>/g) || [];
// Filter down to unique trimmed texts > 2 chars
const navText = [...new Set(navs.map(l => l.replace(/<[^>]+>/g, '').trim()).filter(t => t.length > 2))];

const h1 = html.match(/<h1[^>]*>([\s\S]*?)<\/h1>/g) || [];
const h2 = html.match(/<h2[^>]*>([\s\S]*?)<\/h2>/g) || [];
const h3 = html.match(/<h3[^>]*>([\s\S]*?)<\/h3>/g) || [];

console.log("Links:", navText.slice(0, 30));
console.log("H1:", h1.map(h => h.replace(/<[^>]+>/g, '').trim()));
console.log("H2:", h2.map(h => h.replace(/<[^>]+>/g, '').trim()));
console.log("H3:", h3.map(h => h.replace(/<[^>]+>/g, '').trim()));
