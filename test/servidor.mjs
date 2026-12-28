// Serves public/ with extensionless addresses, as on Vercel. Local use only.
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
const raiz=path.resolve(import.meta.dirname,'../public');
const tipos={'.html':'text/html; charset=utf-8','.js':'text/javascript','.css':'text/css','.webp':'image/webp','.woff2':'font/woff2','.jpg':'image/jpeg','.png':'image/png'};
const porta=Number(process.env.PORT||8790);
http.createServer((req,res)=>{
  const caminho=decodeURIComponent(new URL(req.url,'http://localhost').pathname);
  const base=path.join(raiz,caminho);
  const arquivo=base.startsWith(raiz)&&[base,base.replace(/\/$/,'')+'.html',path.join(base,'index.html')].find(f=>fs.existsSync(f)&&fs.statSync(f).isFile());
  if(!arquivo){res.statusCode=404;res.end();return}
  res.setHeader('content-type',tipos[path.extname(arquivo)]||'application/octet-stream');
  fs.createReadStream(arquivo).pipe(res);
}).listen(porta,'127.0.0.1',()=>console.log('http://localhost:'+porta));
