
(() => {
  
  const input = document.getElementById('amigo');
  const btnAdd = document.getElementById('btnAdd');
  const listaEl = document.getElementById('listaAmigos');
  const resultadoEl = document.getElementById('resultado');
  const btnDraw = document.getElementById('btnDraw');
  const btnClear = document.getElementById('btnClear');

  
  let amigos = [];

  
  function salvarLocalStorage() {
    try {
      localStorage.setItem('amigos', JSON.stringify(amigos));
    } catch (e) {
      
      console.warn('Não foi possível salvar localmente', e);
    }
  }

  function carregarLocalStorage() {
    try {
      const raw = localStorage.getItem('amigos');
      if (raw) {
        amigos = JSON.parse(raw);
      }
    } catch (e) {
      amigos = [];
    }
  }

  
  function renderizarLista() {
    listaEl.innerHTML = '';
    if (amigos.length === 0) {
      const vazio = document.createElement('li');
      vazio.textContent = 'Nenhum amigo adicionado ainda.';
      vazio.style.opacity = '0.7';
      vazio.style.fontStyle = 'italic';
      listaEl.appendChild(vazio);
      return;
    }

    amigos.forEach((nome, index) => {
      const li = document.createElement('li');
      li.setAttribute('data-index', index);

      const span = document.createElement('span');
      span.textContent = nome;

      const actions = document.createElement('div');

      const deleteBtn = document.createElement('button');
      deleteBtn.className = 'delete-btn';
      deleteBtn.type = 'button';
      deleteBtn.title = `Remover ${nome}`;
      deleteBtn.setAttribute('aria-label', `Remover ${nome}`);
      deleteBtn.innerHTML = '✖'; 

      deleteBtn.addEventListener('click', () => {
        removerAmigo(index);
      });

      actions.appendChild(deleteBtn);
      li.appendChild(span);
      li.appendChild(actions);
      listaEl.appendChild(li);
    });
  }

  
  function adicionarAmigo() {
    const nome = input.value.trim();
    if (!nome) {
      alert('Por favor, insira um nome válido.');
      input.focus();
      return;
    }

    
    const existe = amigos.some(a => a.toLowerCase() === nome.toLowerCase());
    if (existe) {
      const ok = confirm('Esse nome já está na lista. Deseja adicionar novamente?');
      if (!ok) {
        input.value = '';
        input.focus();
        return;
      }
    }

    amigos.push(nome);
    salvarLocalStorage();
    renderizarLista();
    input.value = '';
    input.focus();
    limparResultado();
  }

  
  function removerAmigo(index) {
    if (index < 0 || index >= amigos.length) return;
    const nome = amigos[index];
    const ok = confirm(`Remover "${nome}" da lista?`);
    if (!ok) return;
    amigos.splice(index, 1);
    salvarLocalStorage();
    renderizarLista();
    limparResultado();
  }

  
  function sortearAmigo() {
    if (amigos.length === 0) {
      alert('A lista está vazia. Adicione pelo menos um nome antes de sortear.');
      return;
    }
    
    const i = Math.floor(Math.random() * amigos.length);
    const escolhido = amigos[i];

    
    resultadoEl.innerHTML = '';
    const li = document.createElement('li');
    li.textContent = `🎉 ${escolhido} é o nome sorteado!`;
    resultadoEl.appendChild(li);

    
    li.style.opacity = '0';
    li.style.transform = 'translateY(6px)';
    setTimeout(() => {
      li.style.transition = 'all 260ms ease';
      li.style.opacity = '1';
      li.style.transform = 'translateY(0)';
    }, 20);
  }

  
  function limparTudo() {
    if (amigos.length === 0) {
      alert('A lista já está vazia.');
      return;
    }
    const ok = confirm('Deseja realmente limpar todos os nomes e começar novamente?');
    if (!ok) return;
    amigos = [];
    salvarLocalStorage();
    renderizarLista();
    limparResultado();
  }

  function limparResultado() {
    resultadoEl.innerHTML = '';
  }

  
  btnAdd.addEventListener('click', adicionarAmigo);
  btnDraw.addEventListener('click', sortearAmigo);
  btnClear.addEventListener('click', limparTudo);

  
  input.addEventListener('keydown', (ev) => {
    if (ev.key === 'Enter') {
      ev.preventDefault();
      adicionarAmigo();
    }
  });

  
  function init() {
    carregarLocalStorage();
    renderizarLista();
  }

  init();

  
  window._amigoSecreto = {
    get amigos() { return amigos.slice(); }
  };
})();
