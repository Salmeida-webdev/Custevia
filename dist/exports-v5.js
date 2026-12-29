import {labels,modules} from './config-v5.js';
const enc=new TextEncoder();
const xml=s=>String(s??'').replace(/[<>&"']/g,c=>({'<':'&lt;','>':'&gt;','&':'&amp;','"':'&quot;',"'":'&apos;'}[c]));
function save(bytes,type,name){const u=URL.createObjectURL(new Blob([bytes],{type}));const a=document.createElement('a');a.href=u;a.download=name;a.click();setTimeout(()=>URL.revokeObjectURL(u),1000)}
export function parseCSV(text){
 text=text.replace(/^\uFEFF/,'');const first=text.split(/\r?\n/)[0],sep=first.includes(';')?';':',';
 const rows=[];let row=[],val='',quoted=false;
 for(let i=0;i<text.length;i++){
  const c=text[i];if(c==='"'){if(quoted&&text[i+1]==='"'){val+='"';i++}else quoted=!quoted}
  else if(c===sep&&!quoted){row.push(val);val=''}
  else if((c==='\n'||c==='\r')&&!quoted){if(c==='\r'&&text[i+1]==='\n')i++;row.push(val);if(row.some(Boolean))rows.push(row);row=[];val=''}
  else val+=c;
 }
 if(quoted)throw Error('CSV com aspas não fechadas.');
 row.push(val);if(row.some(Boolean))rows.push(row);
 const head=rows.shift()?.map(x=>x.trim())||[];return rows.map(r=>Object.fromEntries(head.map((h,i)=>[h,r[i]||''])));
}
function crc32(a){let c=-1;for(const b of a){c^=b;for(let j=0;j<8;j++)c=(c>>>1)^((c&1)?0xedb88320:0)}return (c^-1)>>>0}
function zip(files){
 let offset=0,parts=[],central=[];
 const header=(size,fields)=>{const a=new Uint8Array(size),v=new DataView(a.buffer);for(const [p,n,w] of fields){if(w===2)v.setUint16(p,n,true);else v.setUint32(p,n,true)}return a};
 for(const [name,body] of Object.entries(files)){
  const n=enc.encode(name),b=enc.encode(body),crc=crc32(b);
  const h=header(30,[[0,0x04034b50,4],[4,20,2],[14,crc,4],[18,b.length,4],[22,b.length,4],[26,n.length,2]]);
  parts.push(h,n,b);
  const c=header(46,[[0,0x02014b50,4],[4,20,2],[6,20,2],[16,crc,4],[20,b.length,4],[24,b.length,4],[28,n.length,2],[42,offset,4]]);
  central.push(c,n);offset+=h.length+n.length+b.length;
 }
 const size=central.reduce((a,b)=>a+b.length,0),end=header(22,[[0,0x06054b50,4],[8,Object.keys(files).length,2],[10,Object.keys(files).length,2],[12,size,4],[16,offset,4]]);
 return new Blob([...parts,...central,end]);
}
function col(n){let s='';for(n++;n;n=Math.floor((n-1)/26))s=String.fromCharCode(65+(n-1)%26)+s;return s}
function xlsx(grid){
 const sheet='<?xml version="1.0" encoding="UTF-8"?><worksheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main"><sheetData>'+grid.map((r,i)=>'<row r="'+(i+1)+'">'+r.map((v,j)=>'<c r="'+col(j)+(i+1)+'" t="inlineStr"><is><t xml:space="preserve">'+xml(v)+'</t></is></c>').join('')+'</row>').join('')+'</sheetData></worksheet>';
 return zip({
 '[Content_Types].xml':'<?xml version="1.0"?><Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/><Override PartName="/xl/workbook.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.sheet.main+xml"/><Override PartName="/xl/worksheets/sheet1.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.worksheet+xml"/></Types>',
 '_rels/.rels':'<?xml version="1.0"?><Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="xl/workbook.xml"/></Relationships>',
 'xl/workbook.xml':'<?xml version="1.0"?><workbook xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main" xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships"><sheets><sheet name="Relatório" sheetId="1" r:id="rId1"/></sheets></workbook>',
 'xl/_rels/workbook.xml.rels':'<?xml version="1.0"?><Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/worksheet" Target="worksheets/sheet1.xml"/></Relationships>',
 'xl/worksheets/sheet1.xml':sheet
 });
}
function pdf(title,records){
 const ascii=s=>String(s).normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^\x20-\x7e]/g,' ').replace(/[\\()]/g,'\\$&');
 const lines=[title,'Custevia - Relatorio demonstrativo',new Date().toLocaleString('pt-BR'),''];
 for(const r of records){
  const entries=Object.entries(r).filter(([k,v])=>v!==null&&v!==undefined&&v!=='');
  for(const [k,v] of entries){
   const words=((labels[k]||k)+': '+String(v)).replace(/[\r\n]+/g,' ').split(' ');
   let line='';for(const word of words){
    const chunks=word.match(/.{1,85}/g)||[''];
    for(const w of chunks){if((line+' '+w).length>90){lines.push(line);line=''}line+=(line?' ':'')+w}
   }if(line)lines.push(line);
  }
  lines.push('');
 }
 const pages=[];for(let i=0;i<lines.length;i+=48)pages.push(lines.slice(i,i+48));
 const objs=['<< /Type /Catalog /Pages 2 0 R >>','', '<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>'];
 const ids=[];for(const page of pages){
  const id=objs.length+1,streamId=id+1;ids.push(id);
  const stream='BT /F1 10 Tf 40 800 Td 15 TL '+page.map(l=>'('+ascii(l)+') Tj T*').join(' ')+' ET';
  objs.push('<< /Type /Page /Parent 2 0 R /MediaBox [0 0 595 842] /Resources << /Font << /F1 3 0 R >> >> /Contents '+streamId+' 0 R >>','<< /Length '+stream.length+' >>\nstream\n'+stream+'\nendstream');
 }
 objs[1]='<< /Type /Pages /Kids ['+ids.map(i=>i+' 0 R').join(' ')+'] /Count '+ids.length+' >>';
 let out='%PDF-1.4\n',offsets=[0];objs.forEach((o,i)=>{offsets.push(out.length);out+=(i+1)+' 0 obj\n'+o+'\nendobj\n'});
 const x=out.length;out+='xref\n0 '+offsets.length+'\n0000000000 65535 f \n'+offsets.slice(1).map(v=>String(v).padStart(10,'0')+' 00000 n \n').join('')+'trailer\n<< /Size '+offsets.length+' /Root 1 0 R >>\nstartxref\n'+x+'\n%%EOF';
 return out;
}
export function downloadReport(k,rs,format){
 const fields=[...new Set(['id','name',...(modules[k]?.fields||['action','kind','actor','at'])])];
 const grid=[fields.map(f=>labels[f]||f),...rs.map(r=>fields.map(f=>r[f]??''))];
 if(format==='xlsx')save(xlsx(grid),'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',k+'.xlsx');
 else if(format==='pdf')save(pdf(modules[k]?.name||k,rs),'application/pdf',k+'.pdf');
 else{
  const safe=v=>{let s=String(v??'');if(/^[=+@\-\t\r]/.test(s))s="'"+s;return '"'+s.replaceAll('"','""')+'"'};
  save('\uFEFF'+grid.map(r=>r.map(safe).join(';')).join('\r\n'),'text/csv;charset=utf-8',k+'.csv');
 }
}
