window.iniciar = function (container) {
  const emojis = ['🐱','🐶','🦊','🐸','🐼','🦁'];
  let cartas = [...emojis, ...emojis].sort(() => Math.random() - 0.5);
  let abertas = [];
  let acertos = 0;
  let travado = false;

  container.innerHTML = `
    <h2>Memória</h2>
    <p id="placar">Pares: 0 / ${emojis.length}</p>
    <div id="grade-memoria"></div>
  `;

  const grade = container.querySelector('#grade-memoria');
  const placar = container.querySelector('#placar');

  cartas.forEach(emoji => {
    const carta = document.createElement('button');
    carta.className = 'carta';
    carta.textContent = '❓';
    carta.onclick = () => virar(carta, emoji);
    grade.appendChild(carta);
  });

  function virar(carta, emoji) {
    if (travado || carta.disabled) return;
    carta.textContent = emoji;
    carta.disabled = true;
    abertas.push({ carta, emoji });

    if (abertas.length === 2) {
      travado = true;
      const [a, b] = abertas;
      if (a.emoji === b.emoji) {
        acertos++;
        placar.textContent = `Pares: ${acertos} / ${emojis.length}`;
        if (acertos === emojis.length) placar.textContent = '🎉 Você venceu!';
        abertas = [];
        travado = false;
      } else {
        setTimeout(() => {
          a.carta.textContent = b.carta.textContent = '❓';
          a.carta.disabled = b.carta.disabled = false;
          abertas = [];
          travado = false;
        }, 800);
      }
    }
  }
};