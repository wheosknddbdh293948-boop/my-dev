import React, {useState,useLayoutEffect,useRef} from 'react';
import {createRoot} from 'react-dom/client';

// app.js owns the eight tool editors. React manages a separate set of drafts
// per tab. No file path or file content is written to preferences.
const invoke=window.__TAURI__.core.invoke;
const root=document.getElementById('workspace');
const version='0.2.0';
const handleError=e=>notify(String(e));
const copyState=()=>({
  data:{...drafts,[current]:{value:source.value,mode}},
  tool:current, pattern:$('#regex').value, flags:$('#flags').value, compare:other.value,
  indent:$('#indent').value
});
function restore(s){
  revision++;
  cancel();
  for(const key of Object.keys(drafts))delete drafts[key];
  Object.assign(drafts,s.data);
  current=null;
  $('#regex').value=s.pattern;$('#flags').value=s.flags;
  other.value=s.compare;$('#indent').value=s.indent;
  history.replaceState(null,'','#'+s.tool);
  route();
}
let serial=1;
function blank(name,tool,body){
  return {id:++serial,name,dirty:false,state:{tool,data:{[tool]:{value:body,mode:0}},
    compare:'',pattern:String.raw`\w+`,flags:'g',indent:'2'}};
}
function Workspace(){
  const [tabs,setTabs]=useState([{id:1,name:'工作区 1',state:copyState(),dirty:false}]);
  const [active,setActive]=useState(1);
  const busy=useRef(false);
  const latest=useRef({tabs,active});
  latest.current={tabs,active};
  const changeTab=(id,next=tabs)=>{
    if(id===active)return;
    const snapshots=next.map(t=>t.id===active?{...t,state:copyState()}:t);
    setTabs(snapshots);
    setActive(id);
    restore(snapshots.find(t=>t.id===id).state);
  };
  function create(name,tool=current,body=''){
    if(tabs.length>=12)return notify('已打开 12 个标签，请先关闭部分标签');
    const t=blank(name||'工作区 '+(serial+1),tool,body);
    changeTab(t.id,[...tabs,t]);
  }
  function close(id){
    const t=tabs.find(item=>item.id===id);
    if(t.dirty&&!confirm('关闭此标签将清空其中所有工具的输入。继续关闭？'))return;
    const next=tabs.filter(item=>item.id!==id);
    if(!next.length)next.push(blank('工作区 '+(serial+1),'json',''));
    if(id===active)changeTab(next.at(-1).id,next);else setTabs(next);
  }
  async function open(){
    if(busy.current)return;
    busy.current=true;
    const tool=current;
    try {
      const file=await invoke('open_text');
      if(!file)return;
      const [name,text]=file, type=name.split('.').pop().toLowerCase();
      const kind=({json:'json',sql:'sql',csv:'csv'})[type]||tool;
      latest.current.create(name,kind,text);
    }catch(e){handleError(e);}finally{busy.current=false;}
  }
  latest.current.create=create;
  async function save(input=false){
    if(busy.current)return;
    if(!input&&output===null)return notify('请先生成有效结果');
    const ext=input?'txt':({json:mode===2?'txt':'json',csv:mode?'csv':'json',sql:'sql'})[current]||'txt';
    busy.current=true;
    try{
      if(await invoke('save_text',{text:input?source.value:output,ext}))notify('文件已保存');
    }catch(e){handleError(e);}finally{busy.current=false;}
  }
  useLayoutEffect(()=>{
    const dirty=()=>setTabs(rows=>rows.map(t=>t.id===active&&!t.dirty?{...t,dirty:true}:t));
    const keydown=e=>{
      if(dialog.open||!e.ctrlKey||e.altKey)return;
      const k=e.key.toLowerCase();
      if(!['n','t','o','s','w','tab'].includes(k))return;
      e.preventDefault();
      if(k==='o')open();
      if(k==='s')save(e.shiftKey);
      if(k==='t'||k==='n')create();
      if(k==='w')close(active);
      if(k==='tab')changeTab(tabs[(tabs.findIndex(t=>t.id===active)+(e.shiftKey?-1:1)+tabs.length)%tabs.length].id);
    };
    $('#open').onclick=open;$('#save').onclick=()=>save();
    $('#save').title='输出另存为 (Ctrl+S)';
    document.addEventListener('keydown',keydown);
    document.addEventListener('input',dirty);
    source.addEventListener('drop',dirty);
    $('#clear').addEventListener('click',dirty);
    document.querySelector('.doc.active')?.scrollIntoView({block:'nearest',inline:'nearest'});
    return ()=>{
      document.removeEventListener('keydown',keydown);
      document.removeEventListener('input',dirty);
      source.removeEventListener('drop',dirty);
      $('#clear').removeEventListener('click',dirty);
    };
  });
  return <>
    <div className="docs">{tabs.map(t=><div className={'doc'+(active===t.id?' active':'')} key={t.id}>
      <button title={t.name} onClick={()=>changeTab(t.id)} aria-pressed={active===t.id}><span>{t.name}</span>{t.dirty?' •':''}</button>
      <button title="关闭标签 (Ctrl+W)" onClick={()=>close(t.id)}>×</button>
    </div>)}</div>
    <button className="new" title="新建工作区 (Ctrl+N)" onClick={()=>create()}>＋</button>
    <button className="action" onClick={open} title="Ctrl+O">打开文件</button>
    <button className="action" onClick={()=>save(true)} title="Ctrl+Shift+S">保存输入</button>
    <button className="action" onClick={()=>save()} title="Ctrl+S">保存结果</button>
  </>;
}
$('#gh').onclick=e=>{e.preventDefault();invoke('repository').catch(handleError);};
$('#about').onclick=()=>modal('my dev 桌面版 · '+version,'Muzi Studio · Windows x64<p>每个标签可独立切换八个工具。输入暂存在内存，退出前请保存需要的文件。主题和收藏保存在本机。</p><p>使用 Tauri 2、React 和系统 WebView2 运行。处理数据无需联网。</p>');
$('#help').onclick=()=>modal('桌面快捷键','Ctrl + N　新建工作区<br>Ctrl + O　打开文件<br>Ctrl + S　保存结果<br>Ctrl + Shift + S　保存输入<br>Ctrl + Tab　切换标签<br>Ctrl + W　关闭标签<br>Ctrl + K　搜索工具<br>Ctrl + Enter　运行<br>Esc　退出面板或弹窗');
createRoot(root).render(<Workspace/>);
setTimeout(()=>{
  let ok=false;
  try {
    ok=Boolean(root.querySelector('.doc.active')&&document.querySelectorAll('nav a').length>=8&&
      JSON.parse(result.textContent).name==='my dev'&&JSON.parse(Engine.json('{"test":1}',0)).test===1);
  } finally {invoke('verify_ui',{ok}).catch(handleError);}
},650);
