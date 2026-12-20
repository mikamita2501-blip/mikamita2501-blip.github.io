function irPara(id) {
  document.querySelectorAll('.tela').forEach(t => t.classList.remove('ativa'));
  document.getElementById(id).classList.add('ativa');
}

async function abrirJogos() {
  const resp = await fetch('games.json');
  const jogos = await resp.json();
  const lista = document.getElementById('lista-jogos');
  lista.innerHTML = '';
  jogos.forEach(j => {
    const b = document.createElement('button');
    b.textContent = `${j.icone} ${j.nome}`;
    b.onclick = () => iniciarJogo(j);
    lista.appendChild(b);
  });
  irPara('selecao');
}

function iniciarJogo(jogo) {
  irPara('jogo');
  const script = document.createElement('script');
  script.src = jogo.arquivo;
  script.onload = () => window.iniciar(document.getElementById('area-jogo'));
  document.body.appendChild(script);
}

function sair() {
  window.close(); // no Electron/Android você troca por app.quit()
}