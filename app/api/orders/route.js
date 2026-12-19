import fs from 'fs';
const FILE='/tmp/aviesx-orders.json';
const FALLBACK='https://script.google.com/macros/s/AKfycbxLq0SflmUuxJK9m02gJZLB6gqXDyWDiewVRoDfmVxnxmwXr-xsjSDydhXR_r-6mpe6/exec';
const SHEET=process.env.AVIESX_SHEET_WEBHOOK_URL||FALLBACK;
const EMAIL=process.env.AVIESX_EMAIL_WEBHOOK_URL||FALLBACK;
function read(){try{return JSON.parse(fs.readFileSync(FILE,'utf8'))}catch{return[]}}
async function hook(url,kind,order){try{const r=await fetch(url,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({kind,to:'info@aviesx.com',order})});return r.ok}catch{return false}}
export async function POST(req){const o=await req.json();o.id=o.id||('AVX-'+Math.random().toString(36).slice(2,8).toUpperCase());o.at=new Date().toISOString();o.createdAt=o.at;const a=read();a.unshift(o);fs.writeFileSync(FILE,JSON.stringify(a));const [sheetSynced,emailSent]=await Promise.all([hook(SHEET,'sheet',o),hook(EMAIL,'email',o)]);return Response.json({ok:true,id:o.id,sheetSynced,emailSent})}
export async function GET(){return Response.json(read())}
