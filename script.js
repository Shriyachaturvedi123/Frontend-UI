document.addEventListener("DOMContentLoaded", () => {
  const prices = { 1: 10.00, 2: 18.00, 3: 24.00 };
  const opts = [1,2,3].map(n => document.getElementById('opt'+n));
  const radios = document.querySelectorAll('.radio');
  const totalEl = document.getElementById('total');
  const cartCountEl = document.getElementById('cartCount');
  const addBtn = document.getElementById('addBtn');
  const toast = document.getElementById('toast');

  let selected = 2; 
  let cartCount = 0;

  function updateSelection(){
    radios.forEach(r => {
      const opt = Number(r.getAttribute('data-opt'));
      if(opt === selected){
        r.classList.add('selected');
      } else {
        r.classList.remove('selected');
      }
    });
    document.getElementById('expandedArea').style.display = selected === 2 ? 'flex' : 'none';
    totalEl.textContent = prices[selected].toFixed(2);
  }

  opts.forEach((el, idx) => {
    el.addEventListener('click', () => {
      selected = idx + 1;
      updateSelection();
    });
  });

  updateSelection();

  addBtn.addEventListener('click', () => {
    cartCount++;
    cartCountEl.textContent = cartCount;
    addBtn.animate([{transform:'scale(1)'},{transform:'scale(0.95)'},{transform:'scale(1)'}], {duration:180});
    showToast(`Added to cart — Total: $${prices[selected].toFixed(2)}`);
  });

  function showToast(msg){
    toast.textContent = msg;
    toast.style.display = 'block';
    toast.style.opacity = '1';
    setTimeout(()=> {
      toast.style.transition = 'opacity 400ms';
      toast.style.opacity = '0';
      setTimeout(()=> toast.style.display='none', 420);
    }, 1400);
  }

  document.addEventListener('keydown', e => {
    if(['ArrowLeft','ArrowUp','ArrowDown','ArrowRight'].includes(e.key)){
      e.preventDefault();
      if(e.key === 'ArrowLeft' || e.key === 'ArrowUp') selected = Math.max(1, selected - 1);
      else selected = Math.min(3, selected + 1);
      updateSelection();
    }
  });
});
