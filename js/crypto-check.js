async function unlockArchive(pass){
  const enc=new TextEncoder(), dec=new TextDecoder();
  const b64=s=>Uint8Array.from(atob(s),c=>c.charCodeAt(0));
  const hex=buf=>Array.from(new Uint8Array(buf)).map(x=>x.toString(16).padStart(2,'0')).join('');
  const data=await fetch('assets/archive.json.enc').then(r=>r.json());
  const material=await crypto.subtle.importKey('raw',enc.encode(pass),'PBKDF2',false,['deriveKey']);
  const key=await crypto.subtle.deriveKey({name:'PBKDF2',salt:b64(data.salt),iterations:data.iterations,hash:'SHA-256'},material,{name:'AES-GCM',length:256},false,['decrypt']);
  const plain=await crypto.subtle.decrypt({name:'AES-GCM',iv:b64(data.iv),additionalData:enc.encode(data.aad)},key,b64(data.ciphertext));
  const text=dec.decode(plain);
  if(hex(await crypto.subtle.digest('SHA-256',enc.encode(text)))!==data.sha256) throw new Error('bad archive');
  return text;
}
