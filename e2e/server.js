const http=require('http'),fs=require('fs'),path=require('path'),zlib=require('zlib');
const T={'.html':'text/html; charset=utf-8','.js':'text/javascript','.css':'text/css','.webp':'image/webp','.png':'image/png','.ico':'image/x-icon','.xml':'application/xml','.txt':'text/plain'};
module.exports=(dir,port)=>{const root=path.resolve(dir),cache={};
return http.createServer((q,r)=>{let p=decodeURIComponent(q.url.split('?')[0]);let f=path.join(root,p);
if(!f.startsWith(root)||!fs.existsSync(f)||fs.statSync(f).isDirectory())f=path.join(root,'index.html');
let c=cache[f];if(!c){const b=fs.readFileSync(f),e=path.extname(f);c=cache[f]={t:T[e]||'application/octet-stream',b,z:/html|js|css|xml|txt/.test(e)?zlib.gzipSync(b):null}}
const h={'content-type':c.t,'cache-control':'no-cache'};let b=c.b;if(c.z&&/gzip/.test(q.headers['accept-encoding']||'')){b=c.z;h['content-encoding']='gzip'}h['content-length']=b.length;r.writeHead(200,h);r.end(b)}).listen(port)};
