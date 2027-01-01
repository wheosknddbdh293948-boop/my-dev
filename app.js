'use strict';
const $=s=>document.querySelector(s);
const paths={
 menu:'M3 6h18M3 12h18M3 18h18',grid:'M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z',
 chevron:'m9 6 6 6-6 6',down:'m6 9 6 6 6-6',shield:'M12 2 3.5 5v6q0 7 8.5 11 8.5-4 8.5-11V5zM8 12l3 3 5-6',
 moon:'M21 13A9 9 0 0 1 11 3a9 9 0 1 0 10 10Z',sun:'M17 12a5 5 0 1 1-10 0 5 5 0 1 1 10 0M12 1v2m0 18v2M1 12h2m18 0h2M4 4l2 2m12 12 2 2M4 20l2-2M18 6l2-2',
 github:'M12 2a10 10 0 0 0-3 19.5v-3c-2.5.8-3-1.2-3-1.2-.5-1-1.5-1.5-1.5-1.5M15 21.5V18q0-1.6-.9-2.2c3.5-.4 5.6-2 5.6-5.3q0-2-1.4-3.5.5-1.2-.1-2.8c-1.5-.1-3.2 1.1-3.2 1.1a13 13 0 0 0-6 0S7.3 4.1 5.8 4.2Q5.2 5.8 5.7 7q-1.4 1.5-1.4 3.5c0 3.3 2.1 4.9 5.6 5.3Q9 16.6 9 18.5M12 2a10 10 0 0 1 3 19.5',
 search:'M17 10a7 7 0 1 1-14 0 7 7 0 1 1 14 0m-2 5 6 6',
 json:'M9 3H7q-2 0-2 3v3q0 3-3 3 3 0 3 3v3q0 3 2 3h2M15 3h2q2 0 2 3v3q0 3 3 3-3 0-3 3v3q0 3-2 3h-2',
 csv:'M3 4h18v16H3zM3 9h18M3 14.5h18M9 9v11M15 9v11',
 sql:'M4 6a8 3 0 1 0 16 0 8 3 0 1 0-16 0M4 6v12a8 3 0 0 0 16 0V6M4 12a8 3 0 0 0 16 0',
 explain:'M12 3 2 21h20ZM12 10v4m0 3v.3',
 encode:'M4 5h5q4 0 4 3.5T9 12H4zm0 7h6q4 0 4 3.5T10 19H4zM18 9l3 3-3 3',
 url:'M10 13q4 4 8-1l2-2a5 5 0 0 0-7-7l-2 2M14 11q-4-4-8 1l-2 2a5 5 0 0 0 7 7l2-2',
 regex:'M15 3v12M10 6l10 6m0-6-10 6M6 17a1.5 1.5 0 1 0 0 3 1.5 1.5 0 1 0 0-3',
 diff:'M5 8v8q0 3 3 3h3l-2-2m2 2-2 2M19 16V8q0-3-3-3h-3l2-2m-2 2 2 2M5 8a2.5 2.5 0 1 0 0-5 2.5 2.5 0 1 0 0 5m14 8a2.5 2.5 0 1 0 0 5 2.5 2.5 0 1 0 0-5',
 star:'m12 2 3.1 6.4 7 1-5.1 5 1.2 7-6.2-3.3-6.2 3.3 1.2-7-5.1-5 7-1Z',
 keyboard:'M2 5h20v14H2zM6 9h.1M10 9h.1M14 9h.1M18 9h.1M6 12h.1M10 12h.1M14 12h.1M18 12h.1M8 15h8',
 info:'M22 12a10 10 0 1 0-20 0 10 10 0 1 0 20 0M12 11v5m0-9v.3',
 indent:'M3 4h18M11 9h10M11 15h10M3 20h18M3 9l3 3-3 3',
 play:'M5 3 20 12 5 21Z',input:'M14 3h-9v18h14V8l-5-5v5h5M9 12h6m-6 4h4',
 output:'M3 4h18v16H3zM7 9l3 3-3 3m6 0h4',sample:'M14 3h-9v18h14V8l-5-5v5h5M11 12l-2 2 2 2m3-4 2 2-2 2',
 folder:'M2 8V5h7l2 2h9v3M2 8v11h17l3-9H5l-3 9',trash:'M3 6h18M5 6l1 15h12l1-15M9 6V3h6v3m-5 4v7m4-7v7',
 expand:'M4 9V4h5m6 0h5v5M4 15v5h5m6 0h5v-5',shrink:'M9 4v5H4m11-5v5h5M4 15h5v5m6 0v-5h5',
 copy:'M9 9h12v12H9zM5 15H3V3h12v2',save:'M12 3v12m-5-5 5 5 5-5M4 15v5h16v-5',x:'M5 5l14 14M5 19 19 5',
 ok:'M22 12a10 10 0 1 0-20 0 10 10 0 1 0 20 0M7 12l3 3 7-7'
};
const icon=k=>`<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="${paths[k]}"/></svg>`;
document.querySelectorAll('[data-i]').forEach(el=>el.insertAdjacentHTML('afterbegin',icon(el.dataset.i)));
const list={
 json:['JSON 格式化','格式化、压缩和校验 JSON 数据，快速定位语法错误。',['格式化','压缩','校验'],
`{
  "name":"my dev",
  "version":"0.1.0",
  "features":["JSON","SQL","Regex"],
  "settings":{"theme":"light","indent":2},
  "local":true,
  "release":1
}`,'JSON 在本地解析，保留原始数字精度。'],
 csv:['CSV / JSON 转换','在逗号分隔的表格和 JSON 对象数组之间转换。',['CSV 转 JSON','JSON 转 CSV'],'name,language,score\n小雨,Python,96\n小明,SQL,88','CSV 首行用作列名。导入表格前请检查公式。','[{"name":"小雨","score":96},{"name":"小明","score":88}]'],
 sql:['SQL 格式化','整理常见 MySQL 查询的关键字和换行。',['关键字大写','关键字小写'],"select name, age, score from student where age >= 18 and score > 85 order by score desc limit 10;",'仅辅助排版，不连接数据库。执行前请核对结果。'],
 explain:['MySQL 错误助手','输入 MySQL 8.0 报错或错误码，查看中文排查建议。',[],"ERROR 1054 (42S22): Unknown column 'score' in 'field list'",'基于 11 种常见错误码提供建议，无法读取表结构。'],
 encode:['Base64 编解码','在 UTF-8 文本和标准 Base64 之间转换。',['编码','解码'],'你好，my dev！','Base64 是编码方式，无法保护机密信息。','bXkgZGV2'],
 url:['URL 编解码','处理单个 URL 参数值，支持中文和特殊字符。',['编码','解码'],'编程 & my dev','按 URI 组件处理，解码时保留加号。','my%20dev%20%26%20SQL'],
 regex:['正则测试','输入 JavaScript 正则表达式与匹配标志，在结果中查看匹配。',[],'hello@example.com\nmy.dev@example.org\nnot an email','表达式无需斜杠。最多显示 1000 次匹配，超时自动停止。'],
 diff:['文本对比','对比原文本与新文本，标出新增和删除的行。',[],'name: my dev\nversion: 0.0.1\nlocal: true','绿色 + 表示新增，红色 − 表示删除。','name: my dev\nversion: 0.1.0\nlocal: true\ntheme: light']
};
const keys=Object.keys(list), source=$('#source'), result=$('#result'), other=$('#compare'), dialog=$('dialog');
let current,mode=0,output=null,worker,timer,watch,toast,revision=0;
const drafts={};
function read(k,d){try{return localStorage.getItem('mydev.'+k)??d;}catch{return d;}}
function store(k,v){try{localStorage.setItem('mydev.'+k,v);}catch{}}
const favorites=new Set(read('favorites','').split(',').filter(k=>keys.includes(k)));
function theme(dark){
 document.documentElement.classList.toggle('dark',dark);
 $('#theme').innerHTML=icon(dark?'sun':'moon');
 store('theme',dark?'dark':'light');
}
theme(read('theme','light')==='dark');
$('#theme').onclick=()=>theme(!document.documentElement.classList.contains('dark'));
function link(k){return `<a href="#${k}" class="${k===current?'active':''}">${icon(k)}${list[k][0]}</a>`;}
function nav(){
 const groups=[['我的收藏',[...favorites]],['数据处理',keys.slice(0,2)],['数据库',keys.slice(2,4)],['编码转换',keys.slice(4,6)],['开发辅助',keys.slice(6)]];
 $('nav').innerHTML=groups.filter(g=>g[1].length).map(([name,ks])=>'<h3>'+name+'</h3>'+ks.map(link).join('')).join('');
 const saved=favorites.has(current);
 $('#star').setAttribute('aria-pressed',saved);
 $('#star').title=saved?'取消收藏':'收藏工具';
 $('#star').setAttribute('aria-label',$('#star').title);
}
$('#star').onclick=()=>{
 if(favorites.has(current)) favorites.delete(current); else favorites.add(current);
 store('favorites',[...favorites].join(','));nav();
};
function menu(on){document.body.classList.toggle('menu',on);$('#shade').hidden=!on;}
$('#menu').onclick=()=>menu($('#shade').hidden);
$('#shade').onclick=()=>menu(false);
$('nav').onclick=()=>menu(false);
function notify(text){
 clearTimeout(toast);$('#notice').textContent=text;$('#notice').hidden=false;
 toast=setTimeout(()=>$('#notice').hidden=true,2300);
}
function modal(title,body){
 menu(false);dialog.querySelector('strong').textContent=title;
 $('#content').innerHTML=body; dialog.showModal();
}
$('.title button').onclick=()=>dialog.close();
dialog.onclick=e=>{if(e.target===dialog)dialog.close();};
$('#privacy').onclick=()=>modal('本地处理','转换和分析都在当前设备上完成。工具不会把输入发给服务器，不记录内容或统计使用行为。切换工具时暂存于当前页面内存，刷新即清空。仅保存主题和收藏偏好。');
$('#about').onclick=()=>modal('my dev · v0.1.0','Muzi Studio 开发工具工作台<br>可直接使用网页版，Windows 便携版在本机打开同一套工具。<p>文件使用 UTF-8 编码，每份最多 256 KiB。建议只处理脱敏数据。</p><p><a href="'+$('#gh').href+'" target="_blank" rel="noopener noreferrer">查看 GitHub 源码</a></p>');
$('#help').onclick=()=>modal('快捷键','<kbd>Ctrl K</kbd>　搜索并切换工具<br><kbd>Ctrl Enter</kbd>　运行当前工具<br><kbd>Esc</kbd>　关闭弹窗、收起面板<br><p>Mac 可以用 Command 代替 Ctrl。</p>');
$('#search').onclick=()=>{
 modal('搜索工具','<input aria-label="搜索工具" placeholder="名称、功能或关键字" autocomplete="off"><div id="hits"></div>');
 const q=$('#content input'), hits=$('#hits');
 q.oninput=()=>{hits.innerHTML=keys.filter(k=>(k+list[k][0]+list[k][1]).toLowerCase().includes(q.value.trim().toLowerCase())).map(link).join('')||'没有找到匹配的工具';};
 q.oninput();q.focus();hits.onclick=()=>dialog.close();
 q.onkeydown=e=>{if(e.key==='Enter')hits.querySelector('a')?.click();};
};
function expand(btn){
 const yes=btn.closest('.panel').classList.toggle('full');
 btn.innerHTML=icon(yes?'shrink':'expand'); btn.title=yes?'还原':'展开';
 btn.setAttribute('aria-label',btn.title);
}
document.querySelectorAll('.expand').forEach(btn=>btn.onclick=()=>expand(btn));
document.addEventListener('keydown',e=>{
 if(dialog.open)return;
 if(e.key==='Escape'){menu(false);$('.full .expand')?.click();}
 if(!(e.ctrlKey||e.metaKey))return;
 if(e.key.toLowerCase()==='k'){e.preventDefault();$('#search').click();}
 if(e.key==='Enter'){e.preventDefault();run();}
});
function toolbar(){
 $('#modes').innerHTML=list[current][2].map((label,i)=>`<button aria-pressed="${i===mode}">${label}</button>`).join('');
 [...$('#modes').children].forEach((btn,i)=>btn.onclick=()=>{
   if(mode===i)return;
   if(['encode','url','csv'].includes(current)&&output!==null)source.value=output;
   mode=i;toolbar();run();
 });
 $('#indentBox').hidden=current!=='json'||mode!==0;
}
function route(){
 if(current)drafts[current]={value:source.value,mode};
 current=keys.includes(location.hash.slice(1))?location.hash.slice(1):'json';
 const t=list[current], draft=drafts[current]; mode=draft?.mode??0;
 source.value=draft?.value??t[3];source.scrollTop=source.scrollLeft=0;
 $('#trail').textContent=$('h1').textContent=t[0];document.title=t[0]+' · my dev';
 $('#desc').textContent=t[1];$('#tip').textContent=t[4];
 $('#patternBox').hidden=current!=='regex';$('#other').hidden=current!=='diff';
 $('.panels').classList.toggle('compare',current==='diff');
 $('.full .expand')?.click();nav();toolbar();run();window.scrollTo(0,0);
}
const escapeHTML=s=>s.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;');
function color(s,kind){
 if(s.length>50000)return escapeHTML(s);
 if(kind==='diff')return s.split('\n').map(line=>/^[+-]/.test(line)?`<span class="${line[0]==='+'?'add':'del'}">${escapeHTML(line)}</span>`:escapeHTML(line)).join('\n');
 if(kind==='sql')return escapeHTML(s).replace(/\b(select|where|from|as|order|by|limit|desc|asc|and|or|join|on|group|insert|into|update|set|delete)\b/gi,'<span class="key">$&</span>');
 if(kind!=='json')return escapeHTML(s);
 return escapeHTML(s).replace(/"(?:\\.|[^"\\])*"(?=\s*:)|"(?:\\.|[^"\\])*"|\b(?:true|false|null)\b|-?\d+(?:\.\d+)?(?:[Ee][+-]?\d+)?/g,(m,i,t)=>{
   const cls=m[0]==='"'?(/^\s*:/.test(t.slice(i+m.length))?'key':'str'):/[-\d]/.test(m[0])?'num':'bool';
   return '<span class="'+cls+'">'+m+'</span>';
 });
}
function lines(el,s){const n=s.split('\n').length;el.textContent=n>12000?'':Array.from({length:n},(_,i)=>i+1).join('\n');}
function sync(){
 const paint=$('#paint');
 paint.style.width=source.clientWidth+'px';paint.style.height=source.clientHeight+'px';
 paint.scrollLeft=source.scrollLeft;paint.scrollTop=$('#inLines').scrollTop=source.scrollTop;
}
source.onscroll=sync;
new ResizeObserver(sync).observe(source);
result.onscroll=()=>$('#outLines').scrollTop=result.scrollTop;
function cursor(){
 const before=source.value.slice(0,source.selectionStart);
 $('#cursor').textContent=`行 ${before.split('\n').length}，列 ${before.length-before.lastIndexOf('\n')}`;
}
document.addEventListener('selectionchange',cursor);
function paint(){
 const s=source.value;
 $('#paint').innerHTML=color(s,current==='csv'&&mode?'json':current==='diff'?'':current)+'\n';
 lines($('#inLines'),s);sync();cursor();$('#chars').textContent=Array.from(s).length+' 字符';
}
function show(value,status,type='ok',html){
 output=type==='ok'?value:null;
 result.className=(type==='bad'?'bad ':'')+(type!=='ok'||current==='explain'?'wrap':'');
 result.innerHTML=html??color(value,type==='ok'?(current==='csv'&&!mode?'json':current):'');
 result.scrollTop=result.scrollLeft=0;
 lines($('#outLines'),value);
 $('#status').className=type;
 $('#status').innerHTML=(type?icon(type==='ok'?'ok':'explain'):'')+escapeHTML(status);
 $('#size').textContent=output!==null?value.split('\n').length+' 行 · '+Array.from(value).length+' 字符':'';
}
function cancel(){
 clearTimeout(timer); clearTimeout(watch);worker?.terminate();worker=null;
}
function matchInWorker(s){
 const code='onmessage=e=>{try{postMessage(('+Engine.match.toString()+')(...e.data))}catch(err){postMessage(String(err.message))}}';
 const address=URL.createObjectURL(new Blob([code],{type:'text/javascript'}));
 worker=new Worker(address);URL.revokeObjectURL(address);
 watch=setTimeout(()=>{cancel();show('耗时过长，已停止匹配。请简化表达式。','匹配超时','bad');},1200);
 worker.onerror=()=>{cancel();show('当前浏览器无法运行独立匹配线程。','匹配失败','bad');};
 worker.onmessage=({data})=>{
   cancel();
   if(typeof data==='string'){show('请检查表达式和匹配标志。\n'+data,'正则错误','bad');return;}
   let last=0,html='';
   for(const [i,n] of data){
     html+=escapeHTML(s.slice(last,i))+'<mark>'+escapeHTML(s.slice(i,i+n))+'</mark>'; last=i+n;
   }
   show(s,'匹配 '+data.length+(data.length===1000?'+':'')+' 处','ok',html+escapeHTML(s.slice(last)));
 };
 worker.postMessage([s,$('#regex').value,$('#flags').value]);
}
function run(){
 cancel();paint();const s=source.value;
 if(!s&&!(current==='diff'&&other.value)){show('','等待输入','');return;}
 try{
   if(s.length>262144||current==='diff'&&other.value.length>262144)throw Error('文本超过 262144 个代码单元，请拆分后再处理。');
   if(current==='regex'){show('','匹配中','');matchInWorker(s);return;}
   const v=current==='diff'?Engine.diff(s,other.value):Engine[current](s,mode,Number($('#indent').value));
   if(v.length>2000000)throw Error('输出过大，请分批处理。');
   show(v,({json:'校验通过',explain:'已匹配规则',diff:'对比完成',sql:'排版完成'})[current]||'转换成功');
 } catch(e){show((e instanceof SyntaxError?'请检查 JSON 格式。\n':'')+e.message,'处理失败','bad');}
}
function change(){
 revision++;cancel();paint();show('','等待运行','');
 if($('#auto').checked)timer=setTimeout(run,220);
}
for(const el of [source,other,$('#regex'),$('#flags')]) el.oninput=change;
$('#auto').onchange=()=>{if($('#auto').checked)run();else clearTimeout(timer);};
$('#run').onclick=run;$('#indent').onchange=run;
function defaults(){
 other.value=list.diff[5];$('#regex').value=String.raw`[\w.]+@[\w.]+\.\w+`;$('#flags').value='gi';
}
$('#sample').onclick=()=>{
 if(current==='diff')other.value=list.diff[5];
 if(current==='regex'){$('#regex').value=String.raw`[\w.]+@[\w.]+\.\w+`;$('#flags').value='gi';}
 source.value=(mode&&['encode','csv','url'].includes(current))?list[current][5]:list[current][3];run();
};
$('#clear').onclick=()=>{source.value='';if(current==='diff')other.value='';run();source.focus();};
$('#copy').onclick=async()=>{
 if(output===null)return notify('请先生成有效结果');
 try{await navigator.clipboard.writeText(output);notify('结果已复制');}
 catch{const r=document.createRange();r.selectNodeContents(result);getSelection().removeAllRanges();getSelection().addRange(r);
 notify(document.execCommand('copy')?'结果已复制':'已选中结果，请手动复制');}
};
$('#save').onclick=()=>{
 if(output===null)return notify('请先生成有效结果');
 const ext=({json:mode===2?'txt':'json',csv:mode?'csv':'json',sql:'sql'})[current]||'txt';
 const a=document.createElement('a');a.download='my-dev.'+ext;
 a.href=URL.createObjectURL(new Blob([output],{type:'text/plain;charset=utf-8'}));a.click();
 setTimeout(()=>URL.revokeObjectURL(a.href),5000);
};
async function openFile(file){
 if(!file)return;
 if(file.size>262144)return notify('文件超过 256 KiB，请先拆分');
 const k=current,version=++revision;
 try{
   const value=new TextDecoder('utf-8',{fatal:true}).decode(await file.arrayBuffer());
   if(k!==current||version!==revision)return;
   source.value=value;change();
 }catch{notify('请使用 UTF-8 文本文件');}
}
$('#open').onclick=()=>$('#file').click();
$('#file').onchange=e=>{openFile(e.target.files[0]);e.target.value='';};
source.ondragover=e=>e.preventDefault();
source.ondrop=e=>{if(e.dataTransfer.files.length){e.preventDefault();openFile(e.dataTransfer.files[0]);}};
defaults();window.onhashchange=route;route();
