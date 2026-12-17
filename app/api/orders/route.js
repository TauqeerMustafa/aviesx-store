import fs from 'fs';
const FILE='/tmp/aviesx-orders.json';
function read(){try{return JSON.parse(fs.readFileSync(FILE,'utf8'))}catch{return[]}}
export async function POST(req){const o=await req.json();o.id=o.id||('AVX-'+Math.random().toString(36).slice(2,8).toUpperCase());o.at=new Date().toISOString();const all=read();all.push(o);fs.writeFileSync(FILE,JSON.stringify(all,null,2));return Response.json({ok:true,id:o.id})}
export async function GET(){return Response.json(read())}
