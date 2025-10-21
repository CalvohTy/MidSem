const list=document.getElementById('cards');
list.addEventListener('click',e=>{
  const btn=e.target.closest('button[data-action]');
  if(!btn) return;
  const card=btn.closest('[data-id]');
  const id=card.dataset.id;
  const action=btn.dataset.action;
  handleAction(id,action);
});
