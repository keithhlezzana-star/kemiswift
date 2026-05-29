const gameArea =
document.getElementById(
  "gameArea"
);

const basket =
document.getElementById(
  "basket"
);

const scoreText =
document.getElementById(
  "score"
);

const popup =
document.getElementById(
  "popup"
);

const popupTitle =
document.getElementById(
  "popupTitle"
);

const popupText =
document.getElementById(
  "popupText"
);

const retryBtn =
document.getElementById(
  "retryBtn"
);

const nextBtn =
document.getElementById(
  "nextBtn"
);

const startBtn =
document.getElementById(
  "startBtn"
);

const startScreen =
document.getElementById(
  "startScreen"
);

const gameContainer =
document.getElementById(
  "gameContainer"
);

/* AUDIO */

const bgMusic =
document.getElementById(
  "bgMusic"
);

const catchSound =
document.getElementById(
  "catchSound"
);

const bombSound =
document.getElementById(
  "bombSound"
);

const winSound =
document.getElementById(
  "winSound"
);


let score = 0;

let gameEnded = false;

/* ITEMS */

const items = [

  "🍓",
  "🍎",
  "🍑",
  "🍒",

  "🍓",
  "🍎",
  "🍑",
  "🍒",

  "💣",
  "💣",
  "💣"

];

let gameLoop;

/* START GAME */
startBtn.onclick = () => {

  startScreen.style.display =
    "none";

  gameContainer.style.display =
    "block";

  bgMusic.play();

  gameLoop =
    setInterval(
      createFruit,
      500
    );
};

/* MOVE BASKET PC */

window.addEventListener(
  "mousemove",

  (e) => {

    basket.style.left =
      e.clientX - 40 + "px";
  }
);

/* MOVE BASKET HP */

window.addEventListener(
  "touchmove",

  (e) => {

    basket.style.left =
      e.touches[0].clientX
      - 40 + "px";
  }
);

/* CREATE ITEM */

function createFruit() {

  if (gameEnded) return;

  const fruit =
    document.createElement(
      "div"
    );

  const randomItem =

    items[
      Math.floor(
        Math.random() *
        items.length
      )
    ];

  fruit.innerText =
    randomItem;

  fruit.classList.add(
    "fruit"
  );

  fruit.style.left =
    Math.random() *
    (window.innerWidth - 50)
    + "px";

  gameArea.appendChild(
    fruit
  );

  let fall =
    setInterval(() => {

      fruit.style.top =
        fruit.offsetTop + 10
        + "px";

      const fruitRect =
        fruit.getBoundingClientRect();

      const basketRect =
        basket.getBoundingClientRect();

      /* CATCH */

      if (

        fruitRect.bottom >=
        basketRect.top &&

        fruitRect.left <
        basketRect.right &&

        fruitRect.right >
        basketRect.left

      ) {

        if (
          randomItem === "💣"
        ) {

          bombSound.play();

          loseGame();

        } else {

          catchSound.play();

          score++;

          scoreText.innerText =
            score;

          if (score >= 14) {

            winGame();
          }
        }

        fruit.remove();

        clearInterval(fall);
      }

      /* REMOVE */

      if (
        fruit.offsetTop >
        window.innerHeight
      ) {

        fruit.remove();

        clearInterval(fall);
      }

    }, 20);
}

/* WIN */

function winGame() {
  
winSound.play();

  gameEnded = true;

  clearInterval(gameLoop);

  popup.classList.remove(
    "hidden"
  );

  popupTitle.innerText =
    "YOU WIN 🎀";

  popupText.innerText =
    "you collected enough fruits 💗";

  nextBtn.classList.remove(
    "hidden"
  );
}

/* LOSE */

function loseGame() {

  gameEnded = true;

  clearInterval(gameLoop);

  popup.classList.remove(
    "hidden"
  );

  popupTitle.innerText =
    "BOOOOM 💣";

  popupText.innerText =
    "you caught the bomb 😭";
}

/* RETRY */

retryBtn.onclick = () => {

  location.reload();
};

/* NEXT PAGE */

nextBtn.onclick = () => {

  location.href =
    "birthday.html";
};