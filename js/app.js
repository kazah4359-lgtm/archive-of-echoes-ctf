let sealClicks=0,titleClicks=0;
const result=document.querySelector('#result');
const seal=document.querySelector('#seal');
const title=document.querySelector('h1');

seal.addEventListener('click',()=>{
  sealClicks++;
  if(sealClicks===7) console.info('Печать отозвалась. Проверьте, что изменится при следующем шаге.');
});

title.addEventListener('click',()=>{
  if(sealClicks>=7){
    titleClicks++;
    if(titleClicks===3){
      localStorage.setItem('archive_phase',String(8*9+1));
      console.info('В состоянии страницы появился новый фрагмент архива.');
    }
  }
});

document.querySelector('#unlock').addEventListener('click',async()=>{
  try{
    const manual=document.querySelector('#key').value.trim();
    if(!manual) throw new Error('empty key');
    const prize=await unlockArchive(manual);
    result.textContent=`Призовой код: ${prize}\n\nОтправьте его организатору.`;
  }catch(e){
    result.textContent='Архив не открылся. Проверьте формат ключа и три независимых фрагмента: оформление, печать, состояние страницы.';
  }
});
