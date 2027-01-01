const fs=require('node:fs');
const dir='desktop-ui/';
fs.mkdirSync(dir,{recursive:true});
for(const file of ['logo.svg','pixel.svg','style.css','engine.js','desktop.css']) fs.copyFileSync(file,dir+file);
for(const file of ['index.html','app.js']) {
  let content=fs.readFileSync(file,'utf8').replaceAll('0.1.0','0.2.0');
  if(file==='index.html')content=content.replace('</head>','<link rel="stylesheet" href="desktop.css"></head>')
    .replace('<main>','<main><div id="workspace"></div>')
    .replace('</body>','<script src="desktop.js"></script></body>');
  fs.writeFileSync(dir+file,content);
}
require('esbuild').buildSync({
  entryPoints:['desktop.jsx'],outfile:dir+'desktop.js',bundle:true,
  define:{'process.env.NODE_ENV':'"production"'},target:'es2021',format:'iife'
});
