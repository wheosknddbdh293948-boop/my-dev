'use strict';
const {test}=require('node:test');
const assert=require('node:assert/strict');
const e=require('./engine.js');
test('JSON literal preservation',()=>{
 const s='{"z":9007199254740993,"a":[null,{},[],true],"z":"a \\"b\\""}';
 assert.equal(e.json(e.json(s,0,4),1),s);
 assert.equal(e.json('[1]',0,4),'[\n    1\n]');
 assert.equal(e.json('false',2),'JSON 语法有效。');
});
test('JSON rejects invalid input',()=>assert.throws(()=>e.json('{"a":1,}'),/JSON 解析失败/));
test('CSV escaping, BOM, multiline and empty values',()=>{
 const raw='name,note\r\n王,"x,y"\r\n李,"a""b\nc"\r\n周,';
 const data=e.csv('\uFEFF'+raw,0);
 assert.equal(JSON.parse(data)[1].note,'a"b\nc');
 assert.equal(e.csv(data,1),raw);
});
test('CSV conflicting keys and malformed columns',()=>{
 for(const s of ['x,x\na,b','x,y\n1','a\n"x','a\n"x"z'])assert.throws(()=>e.csv(s,0));
 assert.throws(()=>e.csv('{}',1));
});
test('CSV property names are data',()=>{
 assert.equal(e.csv('[{"toString":"ok"},{"a":2}]',1),'toString,a\r\nok,\r\n,2');
});
test('MySQL quoted content, line comments and multiple statements',()=>{
 const s="select 'from Here',a from student where n=1; -- select\nselect 2;";
 assert.equal(e.sql(s,0),"SELECT 'from Here', a\nFROM student\nWHERE n=1;\n-- select\nSELECT 2;");
 assert.match(e.sql('SELECT * FROM user',1),/^select/);
});
test('MySQL diagnostics and legal aliases',()=>{
 for(const code of [1045,1046,1048,1054,1055,1062,1064,1136,1146,1451,1452])
   assert.ok(e.explain('ERROR '+code+' (42000)').includes(String(code)));
 assert.ok(e.explain('SELECT name age FROM student;').includes('合法'));
 assert.throws(()=>e.explain('9999'));
});
test('UTF-8 Base64 and URI components',()=>{
 const s='字符串 🐉 + / #?%&';
 for(const fn of [e.encode,e.url])assert.equal(fn(fn(s,0),1),s);
 assert.throws(()=>e.encode('!@',1));
 assert.throws(()=>e.url('%zz',1));
});
test('regex flags and zero-length matches',()=>{
 assert.deepEqual(e.match('aA','a','gi'),[[0,1],[1,1]]);
 assert.deepEqual(e.match('abc','(?=.)','g'),[[0,0],[1,0],[2,0]]);
 assert.throws(()=>e.match('a','[','g'));
});
test('line diff and upper limit',()=>{
 assert.equal(e.diff('a\nb\nc','a\nd\nc'),'  a\n- b\n+ d\n  c');
 assert.throws(()=>e.diff('\n'.repeat(2100),'\n'.repeat(2100)));
});
