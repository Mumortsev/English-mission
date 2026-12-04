import test from 'node:test';
import assert from 'node:assert/strict';
import {renderMarkdown,slug,esc} from '../scripts/textbook-markdown.js';
test('answers stay closed, tables render, and local audio becomes a player',()=>{
 const md='# Задание\n\n| Слово | Значение |\n|---|---|\n| pen | ручка |\n\n[Слушать](a.mp3)\n\n<details><summary>Ключ</summary>\n\n**pen**\n\n</details>';
 const html=renderMarkdown(md,x=>x);
 assert.match(html,/<table>/);assert.match(html,/<audio controls preload="none" src="a.mp3"/);assert.match(html,/<details>\s*<summary>Ключ<\/summary>/);assert.doesNotMatch(html,/<details open/);assert.match(html,/<strong>pen<\/strong>/);
});
test('untrusted html and dangerous links do not execute',()=>{
 const html=renderMarkdown('<script>alert(1)</script>\n\n[bad](javascript:alert)\n\n[good](https://example.com)');
 assert.doesNotMatch(html,/<script>|href="javascript:/);assert.match(html,/&lt;script&gt;/);assert.match(html,/href="https:\/\/example.com"/);
});
test('Cyrillic heading anchors and numbered items',()=>{
 assert.equal(slug('Z03. Числа и простые указания'),'z03-числа-и-простые-указания');
 assert.match(renderMarkdown('6. One\n7. Two'),/<ol start="6">/);
 assert.equal(esc('<&"'), '&lt;&amp;&quot;');
});
