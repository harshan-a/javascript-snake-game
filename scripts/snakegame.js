import {rendering} from './scripts.js';


export class SnakeGame {
  snakeX = 19; snakeY = 19; foodX = 1; foodY = 1;
  movement = 'right'; // movement - used to defines the direction to move;
  movingDirection; // movingDirection - stores the moving direction of snake for some constraints;
  score = 0; 
  highScore = localStorage.getItem('score') || 0; 
  intervalId;
  snakeTailCount = [];
  snakeTailPositions = [];
  gameStatus = false;

  generateHTML() {
    this.generateFood();
    const wrapperHTML = `
      <main class="wrapper">
        <div class="container">
          <section class="top-section">
            <span>Snake Game</span>
            <button class="btn js-start-btn">
              Start
            </button>
          </section>
          <section class="main-section">
            <div class="snake-container">
              <div class="snake snake-head" style="grid-area: ${this.snakeX} / ${this.snakeY}"></div>
              <div class="food" style="grid-area: ${this.foodX} / ${this.foodY}"></div>
            </div>
            <div class="score-details">
              <p class="high-score">High score: <span>${this.highScore}</span></p>
              <p class="score">Score: <span>${this.score}</span></p>
            </div>
          </section>
          <section class="bottom-section">
            <button class="btn">
              left
            </button>
            <div>
              <button class="btn">
                up
              </button>
              <button class="btn">
                down
              </button>
            </div>
            <button class="btn">
              right
            </button>
          </section>
        </div>
      </main>
    `;

    return wrapperHTML;
  }

  startGame(btnElem) {
    // method to start the game
    if(!this.gameStatus) {
      this.callingMovement();
      btnElem.innerHTML = 'Pause';
      this.gameStatus = true;

    } else {
      clearInterval(this.intervalId);
      btnElem.innerHTML = 'Start';
      this.gameStatus = false;
    }
  }

  callingMovement() {
    // method to move the snake by continously calling the movementFunc;
    this.intervalId = setInterval(() => {
      this.movementFunc(this.movement);
    }, 150);
  }

  generateFood() {
    // method to generate the randam position (x, y) for food and just store it into foodX and foodY, return nothing; 
    const x = Math.floor(Math.random() * 38) + 1; 
    const y = Math.floor(Math.random() * 38) + 1;
    // Math.random() - gives the random float value between 0 to 1 (include 0 but not 1);
    // Math.random() * 38 - gives the random float value between 0 to 38 (include 0 but does not give 38, end on 37.999, since 1 is not given by Math.random());
    // Math.floor(Math.random() * 38) - Math.floor() returns the floor value of float as integer, therefore it gives the value from 0 to 37 (include both 0 and 37);
    // Therefore, Math.floor(Math.random() * 38) + 1 - gives the random integer value between 1 to 38 (include both 1 and 38);

    if(this.snakePositionCheck(x, y)) {
      // the food position does not match any snake tail position;
      this.generateFood();
      return;
    }
    this.foodX = x;
    this.foodY = y;
  }

  loadScoreToStorage() {
    if(this.score >= this.highScore)
      localStorage.setItem('score', this.score);
  }

  assignSnakeHeadPosition() {
    // method to assign the snake position(x, y) to snakehead;
    // store the head positions in top of the snakeTailPositions array to track the head;
    document.querySelector('.snake-head').style.gridArea = `
      ${this.snakeX} / ${this.snakeY}
    `;
    this.snakeTailPositions.unshift({ // push into top of the array;
      snakeX : this.snakeX,
      snakeY : this.snakeY
    });
  }

  updateSnake() {
    // method to add a tail to snake if its eats food;
    // push the tail number into snakeTailCount array;
    // increase the score by 1;
    const check1 = this.foodX === this.snakeX;
    const check2 = this.foodY === this.snakeY;
    if(check1 && check2) {
      this.generateFood();
      setTimeout(() => {
        document.querySelector('.food').style.gridArea = `
          ${this.foodX} / ${this.foodY}
        `;
      }, 100);

      const snakeTailNum = this.snakeTailCount.length + 1;
      this.snakeTailCount.push(snakeTailNum);
      const snakeHTML = `<div class="snake snake-${snakeTailNum}"></div>`;
      document.querySelector('.snake-container').innerHTML += snakeHTML;

      // the below code will slice(start_index, end_index) the snakeTailPositions array to snakeTailCount + 1, to keep the snakeTailPositions array small and reduce memory;
      // + 1 is important, since slice not include the value of end_index;
      this.snakeTailPositions = this.snakeTailPositions.slice(0, this.snakeTailCount.length + 1);

      this.score++;
      document.querySelector('.score-details .score span').innerHTML = `${this.score}`;
    }
  }

  snakePositionCheck(x, y) {
    // method to check if snake head's next move hits the snake tail;
    let result = false;
    this.snakeTailCount.forEach(tailNum => {
      const obj = this.snakeTailPositions[tailNum];
      if(obj.snakeX === x && obj.snakeY === y) {
        result = true;
      }
    })
    return result;
  }


  snakeTailMovementFunc() {
    // method to assign position to each snake tail;
    this.snakeTailCount.forEach(tailNum => {
      const obj = this.snakeTailPositions[tailNum];
      document.querySelector(`.snake-${tailNum}`).style.gridArea = `${obj.snakeX} / ${obj.snakeY}`;
    });
  }

  stopMovement() {
    clearInterval(this.intervalId);
    this.loadScoreToStorage();
    alert(`lose the game with score ${this.score}`);
    rendering(); // this func is imported from scripts.js;
  }

  movementFunc(move) {
    if(move === 'up') {
      if(this.snakeX === 1 || this.snakePositionCheck(this.snakeX, this.snakeY)) {
        this.stopMovement();
        return;
      }
      this.snakeX--;
      this.assignSnakeHeadPosition();
      this.updateSnake();    
      this.snakeTailMovementFunc();
      this.movingDirection = 'up';
      
      
    } else if(move === 'down') {
      if(this.snakeX === 38 || this.snakePositionCheck(this.snakeX, this.snakeY)) {
        this.stopMovement();
        return;
      }
      this.snakeX++;
      this.assignSnakeHeadPosition();
      this.updateSnake();
      this.snakeTailMovementFunc();
      this.movingDirection = 'down';

    } else if(move === 'left') {
      if(this.snakeY === 1 || this.snakePositionCheck(this.snakeX, this.snakeY)) {
        this.stopMovement();
        return;
      }
      this.snakeY--;
      this.assignSnakeHeadPosition();
      this.updateSnake();
      this.snakeTailMovementFunc();
      this.movingDirection = 'left';

    } else if(move === 'right') {
      if(this.snakeY === 38 || this.snakePositionCheck(this.snakeX, this.snakeY)) {
        this.stopMovement();
        return;
      }
      this.snakeY++;
      this.assignSnakeHeadPosition();
      this.updateSnake();    
      this.snakeTailMovementFunc();
      this.movingDirection = 'right';
    }
  }

  changeDirectionFunc(key) {

    (key === 'arrowup' || key === 'w' || key === 'up') && (this.movingDirection !== 'down' && (this.movement = 'up'));

    (key === 'arrowdown' || key === 's' || key === 'down') && (this.movingDirection !== 'up' && (this.movement = 'down'));

    (key === 'arrowleft' || key === 'a' || key === 'left') && (this.movingDirection !== 'right' && (this.movement = 'left'));

    (key === 'arrowright' || key === 'd' || key === 'right') && (this.movingDirection !== 'left' && (this.movement = 'right'));
  }
}
