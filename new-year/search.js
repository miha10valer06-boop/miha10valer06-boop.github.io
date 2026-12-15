const field=document.querySelector('#find');
if(field){
 const cards=Array.from(document.querySelectorAll('#products .card'));
 const select=document.querySelector('#source');
 const query=new URLSearchParams(location.search); field.value=query.get("q")||""; select.value=query.get("store")||"";
 function filter(){
   const terms=field.value.toLowerCase().trim().split(/\s+/);
   let count=0;
   for(const a of cards){
     const visible=(!select.value||a.dataset.shop===select.value)&&terms.every(w=>a.dataset.search.includes(w));
     a.hidden=!visible;
     if(visible)count++;
   }
   document.querySelector('#found').textContent=count?count+' products':'No matches. Try a shorter search or select both stores.';
 }
 field.addEventListener('input',filter);
 select.addEventListener('change',filter);
 filter();
}
