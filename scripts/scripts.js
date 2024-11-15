import {SnakeGame} from './snakegame.js';

rendering();

export function rendering() {
  const snakeGame = new SnakeGame();

  const bodyElem = document.querySelector('body');
  bodyElem.innerHTML = snakeGame.generateHTML();
  bodyElem.addEventListener('keydown', (e) => {
    const key = e.key.toLocaleLowerCase();
    snakeGame.changeDirectionFunc(key);
  });
  
  const startBtnElem = document.querySelector('.js-start-btn');
  startBtnElem.addEventListener('click', e => snakeGame.startGame(e.target));
  

  document.querySelectorAll('.bottom-section button')
    .forEach(btn => {
      btn.addEventListener('click', () => {
        const key = btn.innerText;
        snakeGame.changeDirectionFunc(key);
      })
    });
}
