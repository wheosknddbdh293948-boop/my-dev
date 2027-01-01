'use strict';
// All transforms are pure. Formatting validated JSON tokens keeps number literals,
// duplicate keys, escape sequences and input key order intact.
const Engine = (() => {
  function json(text, mode, indent=2) {
    try { JSON.parse(text); }
    catch(e) {
      const pos = +(e.message.match(/position (\d+)/)?.[1] ?? text.length);
      const lines = text.slice(0,pos).split('\n');
      const why = /,\s*[}\]]/.test(text) ? '检查末尾多余的逗号。'
        : /'/.test(text) ? '键名和字符串需要使用英文双引号。'
        : '请检查此处及前一项的引号、冒号、分隔逗号和括号。';
      throw Error(`JSON 解析失败 · 第 ${lines.length} 行，第 ${lines.at(-1).length+1} 列\n${why}`);
    }
    if(mode===2) return 'JSON 语法有效。';
    const tokens = text.match(/"(?:\\.|[^"\\])*"|[{}[\],:]|[^\s{}[\],:"]+/g);
    if(mode===1) return tokens.join('');
    let out='', depth=0;
    const line=()=>'\n'+' '.repeat(depth*indent);
    for(let i=0; i<tokens.length; i++){
      const t=tokens[i];
      if(t==='{'||t==='['){
        out+=t;
        if(['}',']'].includes(tokens[i+1])) out+=tokens[++i];
        else {
          if(++depth>128) throw Error('缩进层级超过 128 层，请改用压缩模式。');
          out+=line();
        }
      } else if(t==='}'||t===']'){ depth--; out+=line()+t; }
      else if(t===',') out+=','+line();
      else out+=t===':'?': ':t;
      if(out.length>2000000) throw Error('格式化结果过长，请减少缩进或拆分数据。');
    }
    return out;
  }
  function csv(text,mode){
    if(mode){
      const rows=JSON.parse(text);
      if(!Array.isArray(rows)||!rows.length||rows.some(row=>!row||typeof row!=='object'||Array.isArray(row)))
        throw Error('需要非空的 JSON 对象数组。');
      const keys=[...new Set(rows.flatMap(row=>Object.keys(row)))];
      if(!keys.length||keys.includes('')||keys.length*rows.length>100000) throw Error('检查空列名，或拆分至 10 万个单元格以内。');
      function quote(v){
        const s=typeof v==='object'&&v!==null? JSON.stringify(v):String(v??'');
        return /[",\r\n]/.test(s)?'"'+s.replaceAll('"','""')+'"':s;
      }
      return [keys.map(quote).join(','),...rows.map(row=>keys.map(k=>quote(Object.hasOwn(row,k)?row[k]:'')).join(','))].join('\r\n');
    }
    text=text.replace(/^\uFEFF/,'').replace(/\r\n?/g,'\n');
    const rows=[]; let row=[],cell='',quoted=false,closed=false;
    for(let i=0;i<text.length;i++){
      const c=text[i];
      if(quoted) {
        if(c!=='"') cell+=c;
        else if(text[i+1]==='"'){cell+='"';i++;}
        else {quoted=false;closed=true;}
      } else if(c===','||c==='\n'){
        row.push(cell); cell=''; closed=false;
        if(c==='\n'){rows.push(row);row=[];}
      } else if(closed) throw Error('引号结束后应接逗号或换行。');
      else if(c==='"' && !cell) quoted=true;
      else if(c==='"')throw Error('请将含引号的字段整体用双引号包裹。');
      else cell+=c;
    }
    if(quoted)throw Error('存在未闭合的双引号。');
    if(!text.endsWith('\n'))rows.push([...row,cell]);
    const keys=rows.shift();
    if(!keys||keys.some(k=>!k.trim())||new Set(keys).size!==keys.length) throw Error('首行必须是非空且不重复的列名。');
    if(keys.join('').length*rows.length>1500000) throw Error('展开后的列名过长，请拆分文件。');
    return JSON.stringify(rows.map((cells,i)=>{
      if(cells.length!==keys.length)throw Error(`第 ${i+2} 条记录的列数与标题不一致。`);
      return Object.fromEntries(keys.map((k,j)=>[k,cells[j]]));
    }),null,2);
  }
  // Conservative layout for common MySQL queries. Never execute SQL.
  function sql(text, mode) {
    const words=new Set('select distinct from where and or as left inner right outer cross join on group by order having limit offset union all insert into values update set delete create table primary key not null default alter drop asc desc between in like is case when then else end exists count sum avg min max'.split(' '));
    const tokens=text.match(/'(?:\\[\s\S]|''|[^'\\])*'|"(?:\\[\s\S]|""|[^"\\])*"|`(?:``|[^`])*`|--(?=\s|$)[^\n]*|#[^\n]*|\/\*[\s\S]*?\*\/|[\w$\u0080-\uffff]+|\s+|[\s\S]/g)||[];
    let result='', prev='', space=false;
    for(const token of tokens) {
      if(/^\s+$/.test(token)){space=true;continue;}
      const word=token.toLowerCase(), keyword=words.has(word)&&prev!=='.';
      const comment=/^(--|#)/.test(token);
      const newline=/^(from|where|left|right|inner|cross|group|order|having|limit|union|values|set|and|or|select)$/.test(word) ||
        (word==='join'&&!/^(left|right|cross|inner|outer)$/.test(prev));
      if(result&&!result.endsWith('\n')){
        if((newline&&space&&prev!=='.')||prev===';')result+='\n'+(/^(and|or)$/.test(word)?'  ':'');
        else if(space||prev===',')result+=' ';
      }
      result+=(keyword?(mode?word:word.toUpperCase()):token)+(comment?'\n':'');
      prev=word;space=false;
    }
    return result.trim();
  }
  function explain(text) {
    const entries={
      1045:'连接被拒绝\n检查用户名、连接主机及账号权限，无需粘贴密码。',
      1046:'没有选择数据库\n先执行 USE 库名，或用 库名.表名 指定目标表。',
      1048:'字段不能为 NULL\n检查 INSERT 或 UPDATE 中该列的值及 NOT NULL 约束。',
      1054:'找不到列\n核对列名、表别名和作用域。字符串常量请用单引号包裹。可用 DESC student; 查看示例表结构。',
      1055:'分组查询含有未确定的列\n检查非聚合字段与 GROUP BY 的关系，按语义补充分组或使用聚合函数。',
      1062:'唯一键冲突\n对照报错中的键名查找已有记录。确认业务上应新增还是更新，避免直接删除原数据。',
      1064:'语法错误\n查看 near 后面的片段，并向前检查引号、括号、逗号和关键字。例如 SHOW DATABASES; 使用复数。',
      1136:'列数和值数不匹配\n逐行核对 INSERT 的列清单和 VALUES 中的值。',
      1146:'表不存在\n检查当前数据库、表名和大小写，可运行 SHOW TABLES; 查看表名。',
      1451:'父记录仍被引用\n先确认子表关联和业务约束，再决定如何处理引用。',
      1452:'外键对应的父记录不存在\n确认父表中已有对应键值，并核对写入顺序。'
    };
    const code=text.match(/(?:^|\b(?:ERROR|errno|code)\s*[:=]?[\s#]*|^#)(\d{4})\b/i)?.[1]||text.match(/\b(1\d{3})\b/)?.[1];
    if(code&&entries[code])return 'MySQL '+code+' · '+entries[code].replace('\n','\n\n排查建议\n');
    if(/^\s*select\s+\w+\s+\w+\s+from\b/i.test(text))
      return '可能使用了隐式别名\n\n这是合法写法。SELECT name age FROM student; 会把 name 命名为 age。\n如要查询两列，请写 SELECT name, age FROM student;';
    throw Error('未识别到支持的 MySQL 错误码。请输入 1045、1046、1048、1054、1055、1062、1064、1136、1146、1451 或 1452。');
  }
  function encode(text,mode){
    try {
      if(mode) return new TextDecoder('utf-8',{fatal:true,ignoreBOM:true}).decode(Uint8Array.from(atob(text),c=>c.charCodeAt(0)));
      return btoa(Array.from(new TextEncoder().encode(text),x=>String.fromCharCode(x)).join(''));
    } catch { throw Error('输入不是有效的 Base64 或解码结果不是 UTF-8 文本。'); }
  }
  function url(text,mode){
    try {return mode?decodeURIComponent(text):encodeURIComponent(text);}
    catch {throw Error('URL 组件编码有误，请检查 % 后的两位十六进制数字与 UTF-8 字节。');}
  }
  function diff(a,b){
    const A=a.split('\n'), B=b.split('\n'), n=A.length,m=B.length;
    if(n*m>4000000||n+m>10000)throw Error('对比行数过多，请分段对比。');
    const d=Array.from({length:n+1},()=>new Uint16Array(m+1));
    for(let i=n-1;i>=0;i--) for(let j=m-1;j>=0;j--)
      d[i][j]=A[i]===B[j]?1+d[i+1][j+1]:Math.max(d[i][j+1],d[i+1][j]);
    let i=0,j=0;const out=[];
    while(i<n||j<m){
      if(i<n&&j<m&&A[i]===B[j]){out.push('  '+A[i++]);j++;}
      else if(i<n&&(j===m||d[i+1][j]>=d[i][j+1]))out.push('- '+A[i++]);
      else out.push('+ '+B[j++]);
    }
    return out.join('\n');
  }
  function match(text,pattern,flags){
    if(!pattern)throw Error('请输入正则表达式。');
    const re=new RegExp(pattern,flags),hits=[];
    for(const m of text.matchAll(re.global?re:new RegExp(pattern,flags+'g'))){
      hits.push([m.index,m[0].length]);
      if(!re.global||hits.length>=1000)break;
    }
    return hits;
  }
  return {json,csv,sql,explain,encode,url,diff,match};
})();
if(typeof module!=='undefined') module.exports=Engine;
