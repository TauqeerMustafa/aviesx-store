import fs from 'fs';import path from 'path';
export default function Home(){const html=fs.readFileSync(path.join(process.cwd(),'store.html'),'utf8');const body=html.match(/<body[^>]*>([\s\S]*)<\/body>/i)?.[1]||html;const head=html.match(/<head[^>]*>([\s\S]*)<\/head>/i)?.[1]||'';return(<div dangerouslySetInnerHTML={{__html:head+body}}/>)}
