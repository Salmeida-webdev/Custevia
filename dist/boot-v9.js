// Keep a recoverable message visible if the application cannot start.
(function(){
 function fail(){
  if(document.documentElement.dataset.ready)return;
  var start=document.querySelector('.startup');
  if(!start)return;
  var p=start.querySelector('p');if(p)p.textContent='Não foi possível iniciar a plataforma.';
  if(start.querySelector('button'))return;
  var button=document.createElement('button');button.className='btn primary';button.textContent='Tentar novamente';
  button.addEventListener('click',function(){location.reload()});start.appendChild(button);
 }
 window.addEventListener('error',fail,true);
 window.addEventListener('custevia-init-error',fail);
 window.setTimeout(fail,12000);
})();
