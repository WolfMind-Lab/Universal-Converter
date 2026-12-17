export type Format = { ext:string; label:string; group:string; mime?:string };
export const formats:Format[] = [
 ...['pdf','docx','doc','odt','rtf','txt','md','html','epub','pptx','ppt','xlsx','xls','ods'].map(ext=>({ext,label:ext.toUpperCase(),group:'Documenti'})),
 ...['png','jpg','jpeg','webp','gif','bmp','tiff','ico','avif','svg'].map(ext=>({ext,label:ext.toUpperCase(),group:'Immagini'})),
 ...['mp4','mkv','avi','mov','webm','wmv','mpeg','3gp'].map(ext=>({ext,label:ext.toUpperCase(),group:'Video'})),
 ...['mp3','wav','flac','aac','m4a','ogg','opus','wma','aiff'].map(ext=>({ext,label:ext.toUpperCase(),group:'Audio'})),
 ...['zip','7z','tar','gz','bz2','xz'].map(ext=>({ext,label:ext.toUpperCase(),group:'Archivi'})),
 ...['json','csv','xml','yaml','yml','sql','vcf','ics'].map(ext=>({ext,label:ext.toUpperCase(),group:'Dati'}))
];
export const extOf=(name:string)=>name.split('.').pop()?.toLowerCase()||'';
export function browserCanConvert(from:string,to:string){
 const text=['txt','md','json','csv','xml','yaml','yml'];
 const images=['png','jpg','jpeg','webp','bmp'];
 return (text.includes(from)&&text.includes(to)) || (images.includes(from)&&images.includes(to));
}
function csvToJson(s:string){const rows=s.trim().split(/\r?\n/).map(line=>line.split(/,(?=(?:[^"]*"[^"]*")*[^"]*$)/).map(v=>v.replace(/^"|"$/g,'').replace(/""/g,'"')));const [h,...r]=rows;return JSON.stringify(r.map(row=>Object.fromEntries(h.map((k,i)=>[k,row[i]??'']))),null,2)}
function jsonToCsv(s:string){const data=JSON.parse(s);if(!Array.isArray(data)||!data.length)throw Error('Il JSON deve contenere un array di oggetti.');const headers=[...new Set(data.flatMap((x:any)=>Object.keys(x)))];const q=(v:any)=>'"'+String(v??'').replace(/"/g,'""')+'"';return [headers.map(q).join(','),...data.map((r:any)=>headers.map(h=>q(r[h])).join(','))].join('\r\n')}
export async function convertInBrowser(file:File,to:string):Promise<Blob>{
 const from=extOf(file.name);
 if(['txt','md','json','csv','xml','yaml','yml'].includes(from)&&['txt','md','json','csv','xml','yaml','yml'].includes(to)){
  let s=await file.text();
  if(from==='csv'&&to==='json')s=csvToJson(s); else if(from==='json'&&to==='csv')s=jsonToCsv(s); else if(from==='json')s=JSON.stringify(JSON.parse(s),null,2); else if(from==='xml'&&to==='txt')s=s.replace(/<[^>]+>/g,' ').replace(/\s+/g,' ').trim();
  return new Blob([s],{type:to==='json'?'application/json':'text/plain;charset=utf-8'});
 }
 const img=['png','jpg','jpeg','webp','bmp'];
 if(img.includes(from)&&img.includes(to)){
  const url=URL.createObjectURL(file); try {const image=new Image();image.src=url;await image.decode();const canvas=document.createElement('canvas');canvas.width=image.naturalWidth;canvas.height=image.naturalHeight;const ctx=canvas.getContext('2d');if(!ctx)throw Error('Canvas non disponibile');ctx.drawImage(image,0,0);const mime=to==='jpg'||to==='jpeg'?'image/jpeg':`image/${to}`;return await new Promise((resolve,reject)=>canvas.toBlob(b=>b?resolve(b):reject(Error('Conversione immagine non riuscita')),mime,.92));} finally {URL.revokeObjectURL(url)}
 }
 throw Error(`Conversione ${from.toUpperCase()} → ${to.toUpperCase()} non disponibile nel browser. Usa il motore server con FFmpeg/LibreOffice installati.`);
}
