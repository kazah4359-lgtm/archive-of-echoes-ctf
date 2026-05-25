(()=>{
  let a=0,b=0;
  const out=document.querySelector('#result');
  const seal=document.querySelector('#seal');
  const title=document.querySelector('h1');
  seal.addEventListener('click',()=>{ a++; });
  title.addEventListener('click',()=>{
    if(a>=7 && ++b===3) localStorage.setItem('archive_phase',String((3**4)-8));
  });
  document.querySelector('#unlock').addEventListener('click',async()=>{
    try{
      const key=document.querySelector('#key').value.trim();
      if(!key) throw new Error('locked');
      const prize=await unlockArchive(key);
      out.textContent=`Призовой код: ${prize}\n\nОтправьте его организатору.`;
    }catch(e){
      out.textContent='Архив не открылся.';
    }
  });
})();
