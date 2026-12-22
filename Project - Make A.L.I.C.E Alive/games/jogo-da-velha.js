window.iniciar = function (container) {
  let tabuleiro = Array(9).fill('');
  let vez = 'X';
  let fim = false;

  const combos = [
    [0,1,2],[3,4,5],[6,7,8],
    [0,3,6],[1,4,7],[2,5,8],
    [0,4,8],[2,4,6]
  ];

  container.innerHTML = `
    <h2>Jogo da Velha</h2>
    <p id="status">Vez de X</p>
    <div id="grade"></div>
    <button id="reiniciar">Reiniciar</button>
  `;

  const grade = container.querySelector('#grade');
  const status = container.querySelector('#status');

  function desenhar() {
    grade.innerHTML = '';
    tabuleiro.forEach((valor, i) => {
      const celula = document.createElement('button');
      celula.className = 'celula';
      celula.textContent = valor;
      celula.onclick = () => jogar(i);
      grade.appendChild(celula);
    });
  }

  function jogar(i) {
    if (fim || tabuleiro[i]) return;
    tabuleiro[i] = vez;

    const venceu = combos.some(c => c.every(p => tabuleiro[p] === vez));
    if (venceu) {
      status.textContent = `🎉 ${vez} venceu!`;
      fim = true;
    } else if (tabuleiro.every(c => c)) {
      status.textContent = 'Deu velha! 🤝';
      fim = true;
    } else {
      vez = vez === 'X' ? 'O' : 'X';
      status.textContent = `Vez de ${vez}`;
    }
    desenhar();
  }

  container.querySelector('#reiniciar').onclick = () => {
    tabuleiro = Array(9).fill('');
    vez = 'X';
    fim = false;
    status.textContent = 'Vez de X';
    desenhar();
  };

  desenhar();
};