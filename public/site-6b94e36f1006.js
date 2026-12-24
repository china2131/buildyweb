'use strict';
(() => {
  const $ = s => document.querySelector(s);
  const all = s => [...document.querySelectorAll(s)];
  const nav = $('#nav'), menu = $('.menu'), preview = $('#preview'), demo = $('#demo'), quote = $('#quote');
  const small = matchMedia('(max-width: 900px)');
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const money = n => n.toLocaleString('pt-BR', {style: 'currency', currency: 'BRL'});
  const go = el => el.scrollIntoView({behavior: reduced.matches ? 'auto' : 'smooth', block: 'start'});
  function toggleMenu(show) {
    nav.classList.toggle('open', show);
    menu.setAttribute('aria-expanded', String(show));
    menu.setAttribute('aria-label', show ? 'Fechar menu' : 'Abrir menu');
    if (show) nav.querySelector('a').focus();
  }
  menu.addEventListener('click', () => toggleMenu(!nav.classList.contains('open')));
  document.addEventListener('click', e => {
    if (!e.target.closest('.menu') && nav.classList.contains('open')) toggleMenu(false);
  });
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && nav.classList.contains('open')) {
      toggleMenu(false);
      menu.focus();
    }
  });
  document.addEventListener('focusin', e => {
    if (!e.target.closest('header') && nav.classList.contains('open')) toggleMenu(false);
  });
  small.addListener(() => toggleMenu(false));
  all('[data-color]').forEach(b => b.addEventListener('click', () => {
    document.documentElement.dataset.palette = b.dataset.color;
    all('[data-color]').forEach(el => el.setAttribute('aria-pressed', String(el === b)));
  }));
  const pause = $('.pause');
  pause.addEventListener('click', () => {
    const paused = $('.strip').classList.toggle('paused');
    pause.setAttribute('aria-label', paused ? 'Retomar faixa' : 'Pausar faixa');
    pause.querySelector('path').setAttribute('d', paused ? 'M7 4v16l12-8Z' : 'M8 5v14M16 5v14');
  });
  function modalLock() {
    document.documentElement.classList.toggle('locked', preview.open || quote.open);
  }
  [preview,quote].forEach(d => d.addEventListener('close', modalLock));
  const portfolio = all('.work');
  function openDemo(button) {
    const key = button.dataset.key;
    const single = key === 'ruasete';
    $('#demoName').textContent = button.querySelector('.caption b').textContent + ' · Demonstração';
    demo.className = key;
    const template = $('#store-' + key);
    demo.textContent = '';
    demo.appendChild(template.content.cloneNode(true));
    const products = all('.product'), options = all('[data-opt]');
    const date = $('#when');
    if (date) {
      const now = new Date();
      date.min = date.value = [now.getFullYear(),String(now.getMonth()+1).padStart(2,'0'),String(now.getDate()).padStart(2,'0')].join('-');
    }
    $('#browse').onclick = () => go($('#products'));
    let selected = products[0], option = options[0], qty = 1;
    const result = $('#result'), confirm = $('.confirm');
    function update() {
      const name = selected.querySelector('b').textContent;
      const day = date && date.value ? date.value.split('-').reverse().join('/') : '';
      const spec = option.dataset.opt;
      const total = money((+selected.dataset.price * +option.dataset.factor + +option.dataset.fee) * qty);
      const summary = (single ? '' : qty + ' × ') + name + ' · ' + spec + (day ? ' · ' + day : '');
      if (!single) {
        $('#count').textContent = qty;
        $('#minus').disabled = qty === 1;
        $('#plus').disabled = qty >= 20;
      }
      $('#selection').src = selected.querySelector('img').src;
      $('#desc').textContent = summary;
      $('#total').textContent = total;
      $('#msg').textContent = single
        ? 'Oi! Tem horário para ' + name.toLowerCase() + ' no dia ' + day + ' (' + spec.toLowerCase() + ')?'
        : 'Oi! Tenho interesse em ' + summary + '. O total ficou em ' + total + '. Pode confirmar a disponibilidade?';
      confirm.hidden = false;
      result.hidden = true;
      products.forEach(el => el.setAttribute('aria-pressed', String(el === selected)));
      options.forEach(el => el.setAttribute('aria-pressed', String(el === option)));
    }
    products.forEach(el => el.onclick = () => {
      selected = el;
      update();
      if (matchMedia('(max-width:680px)').matches) go($('#custom'));
    });
    options.forEach(el => el.onclick = () => { option = el; update(); });
    if (!single) {
      $('#plus').onclick = () => { qty = Math.min(qty+1,20); update(); };
      $('#minus').onclick = () => { qty = Math.max(qty-1,1); update(); };
    }
    if (date) date.oninput = update;
    $('#custom').onsubmit = e => {
      e.preventDefault();
      update();
      result.hidden = false;
      confirm.hidden = true;
      result.focus({preventScroll:true});
      go(result);
    };
    $('#edit').onclick = () => { update(); selected.focus({preventScroll:true}); go($('#products')); };
    update();
    if (!preview.open) preview.showModal();
    demo.scrollTop = 0;
    modalLock();
  }
  function showRoute() {
    const project = portfolio.find(b => location.hash === '#site-' + b.dataset.key);
    if (project) {
      if (quote.open) quote.close();
      if (!preview.open || demo.className !== project.dataset.key) openDemo(project);
    } else {
      if (preview.open) preview.close();
      const detail = all('#duvidas details').find(d => location.hash === '#' + d.id && d.id);
      if (detail) {detail.open = true; go(detail);}
    }
  }
  portfolio.forEach(w => w.onclick = () => {
    history.pushState({portfolio:true}, '', '#site-' + w.dataset.key);
    showRoute();
  });
  function backToGallery() {
    if (history.state && history.state.portfolio) history.back();
    else {
      history.replaceState(null, '', '#projetos');
      preview.close();
      go($('#projetos'));
    }
  }
  $('#close').onclick = backToGallery;
  preview.addEventListener('cancel', e => { e.preventDefault(); backToGallery(); });
  window.addEventListener('popstate', showRoute);
  window.addEventListener('hashchange', showRoute);
  all('.legal,#terms').forEach(a => a.addEventListener('click', () => {
    if (quote.open) quote.close();
    document.getElementById(a.hash.slice(1)).open = true;
  }));
  all('.quoteBtn').forEach(btn => btn.addEventListener('click', () => {
    const plan = btn.closest('.plan'), name = btn.dataset.plan;
    const price = Number(plan.querySelector('.price').textContent.replace(/[^0-9]/g,''));
    const list = [...plan.querySelectorAll('li')].map(li => li.textContent);
    $('#chosen').textContent = name;
    $('#scope').textContent = list[0] + ' · ' + list[3] + ' · ' + list[4] + '.';
    $('#cost').textContent = money(price);
    $('#deposit').textContent = $('#balance').textContent = money(price/2);
    $('#pitch').textContent = 'Oi, BuildyWeb! Vi o plano ' + name + ' por ' + money(price) + ' e queria ' +
      ({Start:'apresentar meus serviços', Pro:'criar uma vitrine com pedidos pelo WhatsApp', Goal:'mostrar meu portfólio e receber pedidos de orçamento'})[name] +
      '. Podemos conversar sobre o projeto e a proposta por escrito?';
    $('#copied').textContent = '';
    quote.showModal();
    quote.scrollTop = 0;
    modalLock();
  }));
  $('#closeQuote').onclick = () => quote.close();
  $('#copyPitch').onclick = async () => {
    const p = $('#pitch');
    try {
      await navigator.clipboard.writeText(p.textContent);
      $('#copied').textContent = 'Copiada!';
    } catch (_) {
      const range = document.createRange();
      range.selectNodeContents(p);
      const selection = window.getSelection();
      selection.removeAllRanges();
      selection.addRange(range);
      $('#copied').textContent = 'Selecione e copie o texto.';
    }
  };
  showRoute();
})();
