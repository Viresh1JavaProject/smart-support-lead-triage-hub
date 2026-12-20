const BASE=import.meta.env.VITE_API_URL||'http://localhost:8080/api';
async function call(path,options={}){const r=await fetch(BASE+path,{...options,headers:{'Content-Type':'application/json',...(options.headers||{})}});const d=await r.json().catch(()=>({}));if(!r.ok)throw new Error(d.error||`Request failed (${r.status})`);return d;}
export const getInquiries=()=>call('/inquiries');
export const createInquiry=data=>call('/inquiries',{method:'POST',body:JSON.stringify(data)});
export const updateStatus=(id,status)=>call(`/inquiries/${id}/status`,{method:'PATCH',body:JSON.stringify({status})});