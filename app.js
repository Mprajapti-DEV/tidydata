const $=s=>document.querySelector(s),E=(t,x,c)=>{const e=document.createElement(t);if(x!=null)e.textContent=x;if(c)e.className=c;return e},J=JSON.stringify;
let H=[],R=[],U=[],L=[],ED=new Set,pg=0,fn="data",V=0,ht,T=null,TV=-1,LQ=null,CH=null,F;const PS=25;
const miss=v=>v==null||/^\s*$/.test(v)||/^(n\/?a|null|none|nan)$/i.test(v.trim()),NUM=/^-?\d+(\.\d+)?$/,IDH=/zip|postal|phone|fax|ssn|\bid\b|_id|\bcode\b/i,ISO=/^\d{4}-\d{2}-\d{2}$/,tt=m=>{$("#ms").textContent=m};
function fm(y,m,d){return m<1||m>12||d<1||d>31?null:y+"-"+String(m).padStart(2,"0")+"-"+String(d).padStart(2,"0")}
function pd(s){s=s.trim();let m;
if(m=s.match(/^(\d{4})[-\/.](\d{1,2})[-\/.](\d{1,2})$/))return fm(+m[1],+m[2],+m[3]);
if(m=s.match(/^(\d{1,2})[-\/.](\d{1,2})[-\/.](\d{4})$/)){let a=+m[1],b=+m[2];if(a>12)[a,b]=[b,a];return fm(+m[3],a,b)}
if(/[a-z]{3}/i.test(s)&&/\d{4}/.test(s)){const d=new Date(s+" UTC");if(!isNaN(d))return d.toISOString().slice(0,10)}
return null}
function col(c){const vs=R.map(r=>r.v[c]),nm=vs.filter(v=>!miss(v));let t="text";
if(!nm.length)t="empty";else if(nm.every(v=>NUM.test(v.trim())))t="number";else if(nm.every(v=>pd(v)))t="date";
if(t==="number"&&(IDH.test(H[c])||nm.some(v=>/^0\d/.test(v.trim()))))t="text";
return{n:H[c],t,ms:vs.length-nm.length,u:new Set(nm.map(v=>v.trim())).size,nm}}
function catmap(i){if(i.t!=="text"||i.u>50||i.u>R.length*.6)return null;const g=Object.create(null);
i.nm.forEach(v=>{const t=v.trim(),k=t.toLowerCase();g[k]=g[k]||Object.create(null);g[k][t]=(g[k][t]||0)+1});
const mp=Object.create(null);let ch=0;for(const k in g){const f=Object.entries(g[k]).sort((a,b)=>b[1]-a[1]);if(f.length>1){f.slice(1).forEach(x=>mp[x[0]]=f[0][0]);ch++}}return ch?mp:null}
function pii(i){if(!i.nm.length)return null;const h=i.nm.length/2,em=/^[^@\s]+@[^@\s]+\.[^@\s]+$/,ph=/^\+?[\d\s().-]{7,}$/;
if(i.nm.filter(v=>em.test(v.trim())).length>=h)return"email addresses";
if(i.nm.filter(v=>{const t=v.trim();return ph.test(t)&&!pd(t)&&!NUM.test(t)}).length>=h)return"phone numbers";return null}
function health(){const n=R.length||1,cs=H.map((_,i)=>col(i)),seen=new Set;let dp=0,er=0,ws=0;
R.forEach(r=>{if(r.v.every(miss))er++;else{const k=r.v.map(x=>x.trim().toLowerCase()).join("\u0001");seen.has(k)?dp++:seen.add(k)}r.v.forEach(x=>{if(x!==x.trim()||/\s\s/.test(x))ws++})});
const mc=cs.reduce((a,c)=>a+c.ms,0),cl=n*H.length,iss=[],cm=[],dt=[],pi=[];
cs.forEach(c=>{if(catmap(c))cm.push(c.n);if(c.t==="date"&&!c.nm.every(v=>ISO.test(v.trim())))dt.push(c.n);const p=pii(c);if(p)pi.push("“"+c.n+"” looks like "+p)});
if(er)iss.push(er+" completely empty row"+(er>1?"s":""));
if(dp)iss.push(dp+" duplicate row"+(dp>1?"s":"")+" (ignoring capitals and spaces)");
if(ws)iss.push(ws+" cells with extra spaces");
if(mc)iss.push(mc+" missing values ("+cs.filter(c=>c.ms).map(c=>c.n+": "+c.ms).join(", ")+")");
if(cm.length)iss.push("Inconsistent spelling or capitals in: "+cm.join(", "));
if(dt.length)iss.push("Dates in mixed formats in: "+dt.join(", "));
const sc=Math.max(0,Math.round(100-Math.min(30,mc/cl*150)-Math.min(25,dp/n*100)-Math.min(10,er/n*100)-Math.min(10,ws/cl*100)-Math.min(15,cm.length*5)-Math.min(10,dt.length*5)));
const h=$("#hc");h.replaceChildren();const s=E("span",sc,"sc");s.style.color=sc>=80?"var(--ok)":sc>=60?"var(--wr)":"var(--rd)";
h.append(s,E("span","/ 100 health score","sub"),E("span",R.length+" rows","chip"),E("span",H.length+" columns","chip"));
const ul=$("#is");ul.replaceChildren();(iss.length?iss:["No problems found. Nice and tidy."]).forEach(x=>ul.append(E("li",x)));
pi.forEach(x=>ul.append(E("li","Personal information: "+x+". Be careful who you share this data with.","w")));
const t=$("#ct");t.replaceChildren();const hr=E("tr");["Column","Type","Missing","Unique values"].forEach(x=>hr.append(E("th",x)));t.append(hr);
cs.forEach(c=>{const tr=E("tr");[c.n,c.t,c.ms,c.u].forEach(x=>tr.append(E("td",x)));t.append(tr)})}
const A={
trim(){let k=0;R.forEach(r=>{for(let c=0;c<r.v.length;c++){const x=r.v[c],t=x.replace(/\s+/g," ").trim();if(t!==x){S(r,c,t);k++}}});
return k&&["Cleaned extra spaces in "+k+" cells",'df = df.apply(lambda c: c.str.replace(r"\\s+", " ", regex=True).str.strip() if c.dtype == "object" else c)']},
empty(){const b=R.length;R=R.filter(r=>!r.v.every(miss));const k=b-R.length;return k&&["Removed "+k+" empty rows",'df = df.dropna(how="all")']},
dedupe(){const s=new Set,b=R.length;R=R.filter(r=>{const k=r.v.map(x=>x.trim().toLowerCase()).join("\u0001");return s.has(k)?false:(s.add(k),true)});const k=b-R.length;
return k&&["Removed "+k+" duplicate rows (ignoring capitals and spaces)","df = df.loc[~df.astype(str).apply(lambda c: c.str.strip().str.lower()).duplicated()]"]},
dates(){const out=[],py=[];H.forEach((h,c)=>{const i=col(c);if(i.t!=="date"||i.nm.every(v=>ISO.test(v.trim())))return;let k=0;
R.forEach(r=>{if(!miss(r.v[c])){const d=pd(r.v[c]);if(d&&d!==r.v[c]){S(r,c,d);k++}}});
if(k){out.push(h);py.push("df["+J(h)+'] = pd.to_datetime(df['+J(h)+'], errors="coerce").dt.strftime("%Y-%m-%d")')}});
return out.length&&["Standardized dates to YYYY-MM-DD in: "+out.join(", ")+" (slash dates read as month/day/year)",py.join("\n")]},
cats(){const out=[],py=[];H.forEach((h,c)=>{const mp=catmap(col(c));if(!mp)return;let k=0;
R.forEach(r=>{const t=r.v[c].trim();if(mp[t]){S(r,c,mp[t]);k++}});
if(k){out.push(h+" ("+k+")");py.push("df["+J(h)+"] = df["+J(h)+"].replace("+J(mp)+")")}});
return out.length&&["Made spelling and capitals consistent in: "+out.join(", ")+". Each group keeps its most common version.",py.join("\n")]},
fill(){const out=[],py=[];H.forEach((h,c)=>{const i=col(c);if(!i.ms||i.t==="empty"||i.t==="date"||IDH.test(h)||pii(i))return;let f;
if(i.t==="number"){const a=i.nm.map(Number).sort((x,y)=>x-y),m=a.length>>1;f=String(a.length%2?a[m]:(a[m-1]+a[m])/2);
py.push("df["+J(h)+"] = df["+J(h)+"].fillna(df["+J(h)+"].median())")}
else{f="Unknown";py.push("df["+J(h)+'] = df['+J(h)+'].fillna("Unknown")')}
R.forEach(r=>{if(miss(r.v[c]))S(r,c,f)});out.push(h+" → "+f)});
return out.length&&["Filled missing values: "+out.join("; ")+" (numbers use the median, text uses “Unknown”)",py.join("\n")]},
drop(){const b=R.length;R=R.filter(r=>!r.v.some(miss));const k=b-R.length;return k&&["Removed "+k+" rows that had a missing value","df = df.dropna()"]}};
function snap(){F={R,L:L.length,ED:new Set(ED),ch:[]};U.push(F)}
function S(r,c,x){F.ch.push(r,c,r.v[c]);r.v[c]=x}
function undo1(){const f=U.pop();if(!f)return;R=f.R;for(let i=f.ch.length-3;i>=0;i-=3)f.ch[i].v[f.ch[i+1]]=f.ch[i+2];L.length=f.L;ED=f.ED}
function go(k){snap();const r=A[k]();if(!r){U.pop();tt("Nothing to change there.");return}L.push({m:r[0],p:r[1],a:{k}});tt(r[0]);ref()}
function auto(){snap();let n=0;["trim","empty","dates","cats","dedupe"].forEach(k=>{const r=A[k]();if(r){L.push({m:r[0],p:r[1],a:{k}});n++}});
if(!n){U.pop();tt("Already tidy. Nothing safe to fix automatically.")}else tt("Auto-clean applied "+n+" kinds of fixes. Any missing values are left for you to decide.");ref()}
function tbl(){const t=$("#dt");t.replaceChildren();const hd=E("tr");hd.append(E("th",""));H.forEach(h=>hd.append(E("th",h)));t.append(hd);const s=pg*PS;
R.slice(s,s+PS).forEach(r=>{const tr=E("tr"),x=E("td","×","x");x.title="Delete this row";
x.onclick=()=>{snap();R=R.filter(q=>q!==r);L.push({m:"Deleted row "+(r.id+1),p:"df = df.drop(index="+r.id+")"});ref()};tr.append(x);
r.v.forEach((v,c)=>{const td=E("td",v);td.contentEditable="true";if(miss(v))td.classList.add("m");if(ED.has(r.id+":"+c))td.classList.add("e");
td.onkeydown=e=>{if(e.key==="Enter"){e.preventDefault();td.blur()}};
td.onblur=()=>{const nv=td.textContent;if(nv===r.v[c])return;snap();
L.push({m:"Edited row "+(r.id+1)+", “"+H[c]+"”: “"+r.v[c]+"” → “"+nv+"”",p:"df.loc["+r.id+", "+J(H[c])+"] = "+J(nv)});
S(r,c,nv);ED.add(r.id+":"+c);td.classList.add("e");td.classList.toggle("m",miss(nv));ref(1)};tr.append(td)});t.append(tr)});
$("#pi").textContent="Rows "+(R.length?s+1:0)+"–"+Math.min(s+PS,R.length)+" of "+R.length;$("#pv").disabled=pg<1;$("#nx").disabled=(pg+1)*PS>=R.length}
function ref(nt){pg=Math.min(pg,Math.max(0,Math.ceil(R.length/PS)-1));V++;if(nt){clearTimeout(ht);ht=setTimeout(health,300)}else{health();tbl();ex();$("#fd").replaceChildren()}
const o=$("#lg");o.replaceChildren();L.forEach(l=>o.append(E("li",l.m)));if(!L.length)o.append(E("li","No changes yet.","sub"));
$("#un").disabled=!U.length;$("#rs").disabled=!U.length&&!L.length}
function ingest(rows,name){while(rows.length>1&&rows[rows.length-1].every(x=>!String(x).trim()))rows.pop();
if(!rows.length||rows[0].every(x=>!String(x).trim())){tt("That file looks empty. Try another one.");return}
if(rows.length>500001){tt("That file has more than 500,000 rows. Try a smaller piece of it.");return}
const w=rows.reduce((a,r)=>Math.max(a,r.length),0);let h=rows[0].map((x,i)=>String(x).trim()||"column_"+(i+1));while(h.length<w)h.push("column_"+(h.length+1));
H=h.map((x,i)=>h.indexOf(x)<i?x+"_"+(i+1):x);
R=rows.slice(1).map((r,i)=>({id:i,v:H.map((_,c)=>r[c]==null?"":String(r[c]))}));
U=[];L=[];ED=new Set;pg=0;fn=name.replace(/\.[^.]+$/,"")||"data";
$("#ap").hidden=false;ref();tt("Loaded "+R.length+" rows. Start with the health check below.")}
const xr=rows=>rows.map(r=>r.map(v=>v==null?"":v instanceof Date?(v.getUTCHours()||v.getUTCMinutes()?v.toISOString().slice(0,16).replace("T"," "):v.toISOString().slice(0,10)):typeof v==="boolean"?(v?"TRUE":"FALSE"):String(v)));
function read(f){if(/\.xls$/i.test(f.name)){tt("Old .xls files aren’t supported. In Excel, choose Save As and pick .xlsx or CSV.");return}
if(/\.xlsx$/i.test(f.name)){if(typeof readXlsxFile==="undefined"){tt("The Excel reader didn’t load. Reload the page.");return}if(f.size>3e7){tt("That Excel file is over 30 MB. Try saving it as a CSV.");return}tt("Reading Excel file…");readXlsxFile(f).then(r=>ingest(xr(r),f.name)).catch(()=>tt("Couldn’t read that Excel file. It may be damaged or password protected."));return}
if(typeof Papa==="undefined"){tt("The CSV reader didn’t load. Check your connection and reload the page.");return}
if(f.size>8e7){tt("That file is over 80 MB. Try a smaller file.");return}
const rows=[];Papa.parse(f,{skipEmptyLines:false,chunkSize:2e6,chunk:(r,p)=>{const d=r.data;for(let i=0;i<d.length;i++)rows.push(d[i]);tt("Reading… "+Math.round(100*r.meta.cursor/f.size)+"%");if(rows.length>500001)p.abort()},complete:()=>ingest(rows,f.name),error:()=>tt("Couldn’t read that file. Is it a CSV?")})}
const SD=`Name,Email,Phone,City,Signup Date,Hours,Shift
Maria Lopez,maria.lopez@example.org,555-0101,Austin,2024-01-05,4,Morning
 maria lopez ,maria.lopez@example.org,555-0101,austin,01/05/2024,4,Morning
James Carter,jcarter@example.org,555-0102,AUSTIN,Jan 7 2024,,Evening
Priya Shah,priya.s@example.org,555-0103,Dallas,2024-01-09,6,morning
Tom Nguyen,tnguyen@example.org,N/A,Dallas,01/11/2024,3,Evening
,,,,,,
Aisha Bello,aisha.b@example.org,555-0106,Houston,2024-01-12,5,Morning
Luis Ortega,l.ortega@example.org,555-0107,houston,01/15/2024,2,MORNING
Grace Kim,gkim@example.org,555-0108,Austin ,Jan 16 2024,8,Evening
Grace Kim,gkim@example.org,555-0108,Austin,2024-01-16,8,Evening
Omar Haddad,ohaddad@example.org,555-0110,Dallas,2024-01-18,,Afternoon
Sofia Rossi,s.rossi@example.org,555-0111,Houston,01/20/2024,4,afternoon
Ben Carter,bcarter@example.org,555-0112,Austin,2024-01-22,7,Evening
John Smith,jsmith@example.org,555-0113,Austin,2024-01-23,3,Evening
Jon Smith,jon.smith@example.org,555-0114,Austin,01/24/2024,5,Evening
Dana Wu,dwu@example.org,555-0115,Austin,2024-01-25,80,Morning`;
const csv=()=>Papa.unparse({fields:H,data:R.map(r=>r.v.map(x=>/^[=+@\t\r]|^-[^\d.]/.test(x)?"'"+x:x))});
const code=()=>'import pandas as pd\n\n# Starting point: review each step before relying on it.\ndf = pd.read_csv("your_file.csv")\n\n'+L.map((l,i)=>"# "+(i+1)+". "+l.m.replace(/\s+/g," ")+"\n"+l.p).join("\n\n")+'\n\ndf.to_csv("cleaned.csv", index=False)\n';
async function cp(t){const o=$("#ou");o.hidden=false;o.value=t;o.select();try{await navigator.clipboard.writeText(t);tt("Copied to your clipboard.")}catch(e){tt("Select the text below and copy it with Ctrl+C or Cmd+C.")}}
const ac=$("#ac"),b0=E("button","Auto-clean","p");b0.onclick=auto;ac.append(b0);
[["trim","Trim extra spaces"],["empty","Remove empty rows"],["dates","Standardize dates"],["cats","Make categories consistent"],["dedupe","Remove duplicates"],["fill","Fill missing values"],["drop","Drop rows with missing values"]].forEach(([k,t])=>{const b=E("button",t);b.onclick=()=>go(k);ac.append(b)});
$("#fi").onchange=e=>{const f=e.target.files[0];if(f)read(f)};
const dz=$("#dz");dz.ondragover=e=>{e.preventDefault();dz.classList.add("on")};dz.ondragleave=()=>dz.classList.remove("on");
dz.ondrop=e=>{e.preventDefault();dz.classList.remove("on");const f=e.dataTransfer.files[0];if(f)read(f)};
$("#sm").onclick=()=>{if(typeof Papa==="undefined"){tt("The CSV reader didn’t load. Check your connection and reload the page.");return}ingest(Papa.parse(SD).data,"sample-volunteers.csv")};
$("#pv").onclick=()=>{pg--;tbl()};$("#nx").onclick=()=>{pg++;tbl()};
$("#un").onclick=()=>{undo1();ref()};
$("#rs").onclick=()=>{while(U.length)undo1();pg=0;ref();tt("Back to your original data.")};
let DL=null;(async()=>{try{DL=window.claude?await claude.use("downloads"):null}catch(e){}})();
$("#dl").onclick=()=>{const nm=fn+"-cleaned.csv",b=new Blob([csv()],{type:"text/csv"});
if(DL){DL.save({filename:nm,data:b}).catch(e=>{if(!e||e.code!=="declined")tt("Couldn’t save the file here. Use Copy CSV instead.")});return}
const a=E("a");a.href=URL.createObjectURL(b);a.download=nm;a.click()};
$("#cc").onclick=()=>cp(csv());$("#cp").onclick=()=>cp(code());
function mk(){if(T&&TV===V)return;const ty=H.map((_,i)=>col(i).t);T=R.map(r=>{const o={};for(let i=0;i<H.length;i++){const v=r.v[i];o[H[i]]=miss(v)?null:ty[i]==="number"?+v:v}return o});TV=V;alasql("CREATE TABLE IF NOT EXISTS data");alasql.tables.data.data=T}
const qe=e=>e&&(e.name==="EvalError"||/unsafe-eval|Content Security/i.test(e.message))?"This preview blocks something SQL needs. It works once the page is hosted on GitHub Pages or Netlify.":"Query problem: "+(e&&e.message||e);
function rq(){const q=$("#sq").value.trim();if(!q)return;if(typeof alasql==="undefined"){$("#qi").textContent="The SQL engine didn’t load. Reload the page.";return}
try{mk();const t0=performance.now(),res=alasql(q);if(!Array.isArray(res)){$("#qi").textContent="Done.";return}LQ=res;const ks=res.length?Object.keys(res[0]):[],t=$("#qt");t.replaceChildren();const hr=E("tr");ks.forEach(k=>hr.append(E("th",k)));t.append(hr);
res.slice(0,200).forEach(o=>{const tr=E("tr");ks.forEach(k=>tr.append(E("td",o[k]==null?"":o[k])));t.append(tr)});
$("#qi").textContent=res.length+" rows"+(res.length>200?" (showing the first 200)":"")+" in "+Math.round(performance.now()-t0)+" ms"}catch(e){$("#qi").textContent=qe(e)}}
function ex(){const cs=H.map((_,i)=>col(i)),a=cs.find(c=>c.t==="text"),n=cs.find(c=>c.t==="number"),d=cs.find(c=>c.t==="date"),m=cs.find(c=>c.ms),b=$("#ex"),B=x=>"["+x+"]";b.replaceChildren();
const SS=[["Show me the first 20 rows","SELECT * FROM data LIMIT 20"],["How many rows are there?","SELECT COUNT(*) AS n_rows FROM data"]];
if(a)SS.push(["How many rows for each "+a.n+"?","SELECT "+B(a.n)+" AS grp, COUNT(*) AS cnt FROM data GROUP BY "+B(a.n)+" ORDER BY cnt DESC LIMIT 20"],["Are there repeated values in "+a.n+"?","SELECT "+B(a.n)+" AS val, COUNT(*) AS cnt FROM data GROUP BY "+B(a.n)+" HAVING COUNT(*) > 1 ORDER BY cnt DESC LIMIT 20"]);
if(n)SS.push(["What are the total, average, lowest and highest "+n.n+"?","SELECT SUM("+B(n.n)+") AS sum_value, AVG("+B(n.n)+") AS average, MIN("+B(n.n)+") AS lowest, MAX("+B(n.n)+") AS highest FROM data"],["Which rows have the highest "+n.n+"?","SELECT * FROM data ORDER BY "+B(n.n)+" DESC LIMIT 10"]);
if(a&&n)SS.push(["Which "+a.n+" has the highest total "+n.n+"?","SELECT "+B(a.n)+" AS grp, SUM("+B(n.n)+") AS sum_value FROM data GROUP BY "+B(a.n)+" ORDER BY sum_value DESC LIMIT 10"]);
if(d)SS.push(["How many rows per month in "+d.n+"?"+(d.nm.every(v=>ISO.test(v.trim()))?"":" (standardize dates first)"),"SELECT SUBSTRING("+B(d.n)+",1,7) AS month, COUNT(*) AS cnt FROM data WHERE "+B(d.n)+" IS NOT NULL GROUP BY SUBSTRING("+B(d.n)+",1,7) ORDER BY month"]);
if(m)SS.push(["Which rows are missing "+m.n+"?","SELECT * FROM data WHERE "+B(m.n)+" IS NULL LIMIT 50"]);
SS.forEach(([t,q])=>{const e=E("button",t);e.title=q;e.onclick=()=>{$("#sq").value=q;rq()};b.append(e)});
const fill=(id,l,bl)=>{const s=$(id),o=s.value;s.replaceChildren();if(bl)s.append(new Option("(none)",""));l.forEach(c=>s.append(new Option(c.n,c.n)));if([...s.options].some(x=>x.value===o))s.value=o};fill("#cx",cs);fill("#cy",cs.filter(c=>c.t==="number"),1)}
function draw(type,lb,vs,tl,pts){if(typeof Chart==="undefined"){tt("The chart library didn’t load. Reload the page.");return}
const st=getComputedStyle(document.documentElement),ac=st.getPropertyValue("--ac").trim(),pal=["#2f4bdc","#0f9d8a","#e08a1e","#c2417c","#7a5af8","#3b9ae1","#7d8a99","#d9534f"];
Chart.defaults.color=st.getPropertyValue("--mu").trim();Chart.defaults.borderColor=st.getPropertyValue("--bd").trim();if(CH)CH.destroy();
LC={type,lb,vs,tl,pts};CH=new Chart($("#cv"),cfg(LC,ac))}
function mkchart(){try{mk();const t=$("#kt").value,x=$("#cx").value,y=$("#cy").value,ag=$("#ca").value;
if(t==="hist"){const a=[];T.forEach(o=>{if(typeof o[x]==="number")a.push(o[x])});if(!a.length){tt("Pick a number column for a histogram.");return}let mn=a[0],mx=a[0];a.forEach(v=>{if(v<mn)mn=v;if(v>mx)mx=v});const k=10,w=(mx-mn)/k||1,b=Array(k).fill(0);a.forEach(v=>b[Math.min(k-1,Math.floor((v-mn)/w))]++);draw("hist",b.map((_,i)=>(mn+i*w).toFixed(1)+" to "+(mn+(i+1)*w).toFixed(1)),b,"Count of "+x);return}
if(t==="scatter"){if(!y){tt("Pick a Y column for a scatter chart.");return}draw("scatter",0,0,x+" vs "+y,T.filter(o=>typeof o[x]==="number"&&typeof o[y]==="number").slice(0,3000).map(o=>({x:o[x],y:o[y]})));return}
const cnt=ag==="COUNT"||!y,q="SELECT ["+x+"] AS x, "+(cnt?"COUNT(*)":ag+"(["+y+"])")+" AS v FROM data WHERE ["+x+"] IS NOT NULL GROUP BY ["+x+"] ORDER BY "+(t==="line"?"x":"v DESC")+" LIMIT 30";
$("#sq").value=q;rq();const res=alasql(q);draw(t,res.map(o=>String(o.x)),res.map(o=>o.v),(cnt?"Count":ag+" of "+y)+" by "+x)}catch(e){tt(qe(e))}}
function lev(a,b,m){if(Math.abs(a.length-b.length)>m)return m+1;let p=Array.from({length:b.length+1},(_,j)=>j);for(let i=1;i<=a.length;i++){const c=[i];let mn=i;for(let j=1;j<=b.length;j++){const v=Math.min(p[j]+1,c[j-1]+1,p[j-1]+(a[i-1]===b[j-1]?0:1));c[j]=v;if(v<mn)mn=v}if(mn>m)return m+1;p=c}return p[b.length]}
function fz(i){if(i.u<2||i.u>1500)return[];const cnt=Object.create(null);i.nm.forEach(v=>{v=v.trim();cnt[v]=(cnt[v]||0)+1});
const vs=Object.keys(cnt).filter(v=>v.length>=4).sort((a,b)=>a.length-b.length),par=Object.create(null),f=x=>par[x]===x?x:(par[x]=f(par[x]));vs.forEach(v=>par[v]=v);
for(let a=0;a<vs.length;a++)for(let b=a+1;b<vs.length&&vs[b].length-vs[a].length<=2;b++){const x=vs[a].toLowerCase(),y=vs[b].toLowerCase();if(x===y||x.replace(/\d/g,"#")===y.replace(/\d/g,"#"))continue;const m=Math.min(x.length,y.length)>=8?2:1;if(lev(x,y,m)<=m)par[f(vs[a])]=f(vs[b])}
const g=Object.create(null);vs.forEach(v=>{const r=f(v);(g[r]=g[r]||[]).push(v)});
return Object.values(g).filter(a=>a.length>1).slice(0,15).map(a=>{const vals=a.map(v=>[v,cnt[v]]).sort((p,q)=>q[1]-p[1]);return{vals,canon:vals[0][0]}})}
function fnd(){const o=$("#fd");o.replaceChildren();let n=0;
const card=(t,w,bt)=>{const d=E("div","","cd2"),r=E("div","","row");d.append(E("b",t),E("p",w,"sub"));bt.forEach(([x,fx])=>{const b=E("button",x);b.onclick=fx;r.append(b)});d.append(r);o.append(d);n++},keep=e=>e.target.closest(".cd2").remove();
H.forEach((h,c)=>{const i=col(c);
if(i.t==="number"&&!IDH.test(h)){const a=i.nm.map(Number).sort((x,y)=>x-y);if(a.length>=8){const q=p=>{const k=(a.length-1)*p,f=Math.floor(k);return a[f]+(a[Math.min(f+1,a.length-1)]-a[f])*(k-f)},q1=q(.25),iq=q(.75)-q1;
if(iq>0){const r2=x=>+x.toFixed(2),lo=r2(q1-1.5*iq),hi=r2(q(.75)+1.5*iq),rs=R.filter(r=>!miss(r.v[c])&&(+r.v[c]<lo||+r.v[c]>hi));
if(rs.length)card("Unusual values in “"+h+"”: "+rs.length+" row"+(rs.length>1?"s":""),"Typical values run from about "+lo+" to "+hi+" (the 1.5×IQR rule). For example: "+rs.slice(0,5).map(r=>"row "+(r.id+1)+" has "+r.v[c]).join("; ")+". These may be real, so check before changing them.",
[["Remove these rows",()=>{snap();const s=new Set(rs);R=R.filter(r=>!s.has(r));L.push({m:"Removed "+rs.length+" rows with unusual "+h+" values (outside "+lo+" to "+hi+")",p:"df = df[df["+J(h)+"].between("+lo+", "+hi+") | df["+J(h)+"].isna()]",a:{k:"rmo",col:h,lo,hi}});ref();fnd()}],
["Cap at "+lo+" / "+hi,()=>{snap();rs.forEach(r=>S(r,c,String(+r.v[c]<lo?lo:hi)));L.push({m:"Capped "+rs.length+" unusual "+h+" values to between "+lo+" and "+hi,p:"df["+J(h)+"] = df["+J(h)+"].clip(lower="+lo+", upper="+hi+")",a:{k:"cap",col:h,lo,hi}});ref();fnd()}],["Keep as they are",keep]])}}}
if(i.t==="text"&&!IDH.test(h)&&!pii(i))fz(i).forEach(g=>card("Possible spelling variants in “"+h+"”","These may be the same thing typed differently: "+g.vals.map(v=>"“"+v[0]+"” ("+v[1]+" rows)").join(", ")+". Merging uses the most common version.",
[["Merge into “"+g.canon+"”",()=>{snap();const vs=new Set(g.vals.map(v=>v[0])),mp={};let k=0;R.forEach(r=>{const t=r.v[c].trim();if(t!==g.canon&&vs.has(t)){S(r,c,g.canon);k++}});g.vals.forEach(v=>{if(v[0]!==g.canon)mp[v[0]]=g.canon});L.push({m:"Merged look-alike values in "+h+" into “"+g.canon+"” ("+k+" rows)",p:"df["+J(h)+"] = df["+J(h)+"].replace("+J(mp)+")",a:{k:"map",col:h,mp:{...mp}}});ref();fnd()}],["Keep separate",keep]]))});
if(!n)o.append(E("p","Nothing unusual found: no outliers or look-alike values.","sub"))}
const bf=E("button","Look for outliers and look-alike values");bf.onclick=fnd;ac.append(bf);
const RK=["trim","empty","dedupe","dates","cats","fill","drop"];
function applyRec(rec){if(!rec||rec.app!=="TidyData"||!Array.isArray(rec.steps)||rec.steps.length>200)throw new Error("bad recipe");
snap();let ok=0;const sk=[];
rec.steps.forEach(s=>{try{const k=s&&s.k;
if(RK.includes(k)){const r=A[k]();if(r){L.push({m:r[0]+" (from recipe)",p:r[1],a:{k}});ok++}return}
const c=H.indexOf(String(s&&s.col));if(c<0){sk.push("column “"+String(s&&s.col).slice(0,40)+"” not found");return}const h=H[c];
if(k==="map"&&s.mp&&typeof s.mp==="object"){const mp=new Map(Object.entries(s.mp).filter(e=>typeof e[1]==="string"));let n=0;R.forEach(r=>{const t=r.v[c].trim();if(mp.has(t)&&r.v[c]!==mp.get(t)){S(r,c,mp.get(t));n++}});
if(n){const o=Object.fromEntries(mp);L.push({m:"Merged look-alike values in "+h+" ("+n+" rows, from recipe)",p:"df["+J(h)+"] = df["+J(h)+"].replace("+J(o)+")",a:{k,col:h,mp:o}});ok++}return}
if((k==="cap"||k==="rmo")&&isFinite(s.lo)&&isFinite(s.hi)){const lo=+s.lo,hi=+s.hi,rs=R.filter(r=>!miss(r.v[c])&&NUM.test(r.v[c].trim())&&(+r.v[c]<lo||+r.v[c]>hi));if(!rs.length)return;
if(k==="cap"){rs.forEach(r=>S(r,c,String(+r.v[c]<lo?lo:hi)));L.push({m:"Capped "+rs.length+" unusual "+h+" values to between "+lo+" and "+hi+" (from recipe)",p:"df["+J(h)+"] = df["+J(h)+"].clip(lower="+lo+", upper="+hi+")",a:{k,col:h,lo,hi}})}
else{const x=new Set(rs);R=R.filter(r=>!x.has(r));L.push({m:"Removed "+rs.length+" rows with unusual "+h+" values (from recipe)",p:"df = df[df["+J(h)+"].between("+lo+", "+hi+") | df["+J(h)+"].isna()]",a:{k,col:h,lo,hi}})}ok++;return}
sk.push("an unknown step")}catch(e){sk.push("a step that failed")}});
if(!ok){U.pop();tt("No changes: this data already matches the recipe."+(sk.length?" Skipped: "+[...new Set(sk)].join("; ")+".":""));return}
tt("Recipe applied: "+ok+" of "+rec.steps.length+" steps made changes."+(sk.length?" Skipped: "+[...new Set(sk)].join("; ")+".":""));ref()}
const br=E("button","Apply a saved recipe…");br.onclick=()=>$("#rf").click();ac.append(br);
$("#rf").onchange=e=>{const f=e.target.files[0];e.target.value="";if(!f)return;if(f.size>1e6){tt("That file is too big to be a recipe.");return}const fr=new FileReader();
fr.onload=()=>{try{applyRec(JSON.parse(fr.result))}catch(x){tt("That doesn’t look like a TidyData recipe.")}};fr.readAsText(f)};
$("#sr").onclick=()=>{const st=L.filter(l=>l.a).map(l=>l.a),sk=L.length-st.length;if(!st.length){tt("Nothing to save yet. Clean something first.");return}
const t=J({app:"TidyData",v:1,created:new Date().toISOString().slice(0,10),steps:st},null,1),o=$("#ou");o.hidden=false;o.value=t;o.select();
const b=new Blob([t],{type:"application/json"}),nm=fn+"-recipe.json";if(DL)DL.save({filename:nm,data:b}).catch(()=>{});else{const a=E("a");a.href=URL.createObjectURL(b);a.download=nm;a.click()}
tt("Recipe saved with "+st.length+" steps."+(sk?" "+sk+" manual edits or row deletions aren’t included because they only apply to specific rows.":""))};
let DB=[],DC=[],LC=null;const PAL=["#2f4bdc","#0f9d8a","#e08a1e","#c2417c","#7a5af8","#3b9ae1","#7d8a99","#d9534f"];
function cfg(l,ac){const{type,lb,vs,tl,pts}=l;return{type:type==="hist"?"bar":type,data:type==="scatter"?{datasets:[{label:tl,data:pts,backgroundColor:ac}]}:{labels:lb,datasets:[{label:tl,data:vs,backgroundColor:type==="pie"?lb.map((_,i)=>PAL[i%8]):ac,borderColor:ac}]},options:{responsive:true,maintainAspectRatio:false,plugins:{legend:{display:type==="pie"}}}}}
function rdb(){const g=$("#db");DC.forEach(c=>c.destroy());DC=[];g.replaceChildren();
if(!DB.length){g.append(E("p","Nothing pinned yet. Draw a chart or run a query, then pin it here.","sub"));return}
const st=getComputedStyle(document.documentElement),ac=st.getPropertyValue("--ac").trim();
if(typeof Chart!=="undefined"){Chart.defaults.color=st.getPropertyValue("--mu").trim();Chart.defaults.borderColor=st.getPropertyValue("--bd").trim()}
DB.forEach((p,i)=>{const d=E("div","","dbc"+(p.w==2?" w2":"")),ti=E("input","","ti");ti.value=p.title;ti.setAttribute("aria-label","Card title");ti.oninput=()=>{p.title=ti.value};d.append(ti);
if(p.k==="chart"){const w=E("div","","cv"),cv=E("canvas");w.append(cv);d.append(w);if(typeof Chart!=="undefined")DC.push(new Chart(cv,cfg(p.l,ac)))}
else if(p.k==="kpi")d.append(E("div",p.val,"kpi"));
else if(p.k==="table"){const t=E("table"),h=E("tr");p.cols.forEach(c=>h.append(E("th",c)));t.append(h);p.rows.forEach(r=>{const tr=E("tr");r.forEach(x=>tr.append(E("td",x)));t.append(tr)});const w=E("div","","tw");w.append(t);d.append(w)}
else{const ta=E("textarea");ta.value=p.text;ta.oninput=()=>{p.text=ta.value};ta.setAttribute("aria-label","Note");d.append(ta)}
const r=E("div","","row"),bt=(x,f,dis)=>{const b=E("button",x);b.onclick=f;if(dis)b.disabled=true;r.append(b)};
bt("Move up",()=>{[DB[i-1],DB[i]]=[DB[i],DB[i-1]];rdb()},i==0);bt("Move down",()=>{[DB[i+1],DB[i]]=[DB[i],DB[i+1]];rdb()},i==DB.length-1);
bt(p.w==2?"Make narrow":"Make wide",()=>{p.w=p.w==2?1:2;rdb()});bt("Remove",()=>{DB.splice(i,1);rdb()});d.append(r);g.append(d)})}
const pin=p=>{if(DB.length>=24){tt("A dashboard can hold up to 24 items.");return}DB.push({w:1,...p});rdb();tt("Pinned to your dashboard.")};
$("#pc").onclick=()=>{if(!LC){tt("Draw a chart first (section 6).");return}pin({k:"chart",title:LC.tl,l:JSON.parse(J(LC)),w:2})};
$("#pk").onclick=()=>{if(!LQ||LQ.length!==1||Object.keys(LQ[0]).length!==1){tt("Run a query that returns a single value first, like SELECT COUNT(*) AS n_rows FROM data.");return}const k=Object.keys(LQ[0])[0],v=LQ[0][k];pin({k:"kpi",title:k.replace(/_/g," "),val:typeof v==="number"?(+v.toFixed(2)).toLocaleString():String(v)})};
$("#pt").onclick=()=>{if(!LQ||!LQ.length){tt("Run a query first.");return}const cols=Object.keys(LQ[0]).slice(0,8);pin({k:"table",title:"Query result",cols,rows:LQ.slice(0,10).map(o=>cols.map(c=>o[c]==null?"":String(o[c]))),w:2})};
$("#pn").onclick=()=>pin({k:"note",title:"Note",text:"",w:2});
function cimg(l){if(typeof Chart==="undefined")return"";const cv=E("canvas");cv.width=900;cv.height=420;const o=[Chart.defaults.color,Chart.defaults.borderColor];Chart.defaults.color="#334155";Chart.defaults.borderColor="#cbd5e1";
try{const k=cfg(l,"#2f4bdc");k.options={responsive:false,animation:false,plugins:{legend:{display:l.type==="pie"}}};k.plugins=[{id:"bg",beforeDraw(c){c.ctx.save();c.ctx.fillStyle="#fff";c.ctx.fillRect(0,0,c.width,c.height);c.ctx.restore()}}];const c=new Chart(cv,k),u=cv.toDataURL("image/png");c.destroy();return u}finally{Chart.defaults.color=o[0];Chart.defaults.borderColor=o[1]}}
function dbhtml(){const e=s=>String(s).replace(/[&<>"']/g,c=>"&#"+c.charCodeAt(0)+";"),t=e($("#dbt").value||"Dashboard");
const cs=DB.map(p=>{let b="";if(p.k==="chart"){const u=cimg(p.l);b=u?'<img alt="'+e(p.title)+'" src="'+u+'">':""}else if(p.k==="kpi")b='<div class="k">'+e(p.val)+"</div>";
else if(p.k==="table")b='<div class="o"><table><tr>'+p.cols.map(c=>"<th>"+e(c)+"</th>").join("")+"</tr>"+p.rows.map(r=>"<tr>"+r.map(x=>"<td>"+e(x)+"</td>").join("")+"</tr>").join("")+"</table></div>";
else b='<p style="white-space:pre-wrap">'+e(p.text)+"</p>";return'<section class="'+(p.w==2?"w":"")+'"><h2>'+e(p.title)+"</h2>"+b+"</section>"}).join("");
return'<!DOCTYPE html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>'+t+'</title><style>body{font:16px/1.5 system-ui,sans-serif;margin:0;background:#eef2f6;color:#0f1b2d}main{max-width:1000px;margin:0 auto;padding:24px 16px}h1{margin:0}p.s{color:#5b6b80}.g{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:12px}section{background:#fff;border:1px solid #cfd8e3;border-radius:6px;padding:12px;min-width:0}section.w{grid-column:span 2}h2{font-size:1rem;margin:0 0 8px}.k{font-size:2.6rem;font-weight:800}img{max-width:100%;height:auto}.o{overflow-x:auto}table{border-collapse:collapse;font-size:.9rem}th,td{border-bottom:1px solid #cfd8e3;padding:4px 8px;text-align:left}@media(max-width:640px){.g{grid-template-columns:1fr}section.w{grid-column:auto}}@media print{body{background:#fff}section{break-inside:avoid}}</style></head><body><main><h1>'+t+'</h1><p class="s">Made with TidyData on '+new Date().toISOString().slice(0,10)+". A snapshot of the data at that time.</p><div class=\"g\">"+cs+"</div></main></body></html>"}
$("#dd").onclick=()=>{if(!DB.length){tt("Pin something first.");return}let h;try{h=dbhtml()}catch(x){tt("Couldn’t build the dashboard file.");return}const b=new Blob([h],{type:"text/html"}),nm=($("#dbt").value||"dashboard").replace(/[^\w-]+/g,"-").slice(0,40)+".html";
if(DL)DL.save({filename:nm,data:b}).catch(()=>{});else{const a=E("a");a.href=URL.createObjectURL(b);a.download=nm;a.click()}};
rdb();
$("#rq").onclick=rq;$("#dw").onclick=mkchart;
$("#cq").onclick=()=>{if(!LQ||!LQ.length){tt("Run a query first.");return}const ks=Object.keys(LQ[0]);if(ks.length<2){tt("Chart needs a query with two columns: labels, then numbers.");return}const t=$("#kt").value;draw(t==="hist"||t==="scatter"?"bar":t,LQ.slice(0,50).map(o=>String(o[ks[0]])),LQ.slice(0,50).map(o=>+o[ks[1]]),ks[1]+" by "+ks[0])};
addEventListener("beforeunload",e=>{if(L.length||DB.length){e.preventDefault();e.returnValue=""}});
