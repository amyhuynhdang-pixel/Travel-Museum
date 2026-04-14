// all our questions live here — each one has a city, a question,
// 4 options, and the index of the right answer (starts at 0)
let questions = [
  { city: "Da Nang", question: "Which clue matches Da Nang?", options: ["Famous for gondolas","Sugarloaf Mountain","Golden Bridge held by giant hands","Statue is over 124 ft tall"], correct: 2 },
  { city: "Rio", question: "Which clue matches Rio?", options: ["Golden Bridge held by giant hands","Statue is over 124 ft tall","Built on canals","Rialto Bridge"], correct: 1 },
  { city: "Venice", question: "Which clue matches Venice?", options: ["No cars, only boats","Samba music","My Khe Beach","Brazilian BBQ"], correct: 0 },
  { city: "Da Nang", question: "Which food is from Da Nang?", options: ["Gelato","Mi Quang","Feijoada","Pasta"], correct: 1 },
  { city: "Rio", question: "Which attraction is in Rio?", options: ["Grand Canal","Marble Mountains","Christ the Redeemer","Golden Bridge"], correct: 2 },
  { city: "Venice", question: "Which attraction is in Venice?", options: ["Copacabana Beach","Golden Bridge","Rialto Bridge","Son Tra Night Market"], correct: 2 }
];

let currentQ;            // whichever question we're on right now
let score = 0;           // player's score, starts at zero obv
let index = 0;           // which question number we're at
let timeLeft = 10;       // 10 seconds per question, don't overthink it!
let timer;               // we save the timer here so we can cancel it later
let gameState = "start"; // can be "start", "playing", or "end"

// runs once at the beginning — just sets up the canvas
function setup() {
  createCanvas(600, 400);
  textAlign(CENTER, CENTER); // center text everywhere by default, saves us work
}

// this runs every single frame — think of it as the game loop
// it just figures out which screen to show and hands off to the right function
function draw() {
  background(220, 240, 255); // nice light blue bg to reset each frame

  if (gameState === "start") {
    showStartScreen();
  } else if (gameState === "playing") {
    showQuestion();
  } else if (gameState === "end") {
    showEndScreen();
  }
}

// the welcome screen — shown before anything starts
function showStartScreen() {
  // big title up top
  fill(30, 80, 180);
  textSize(32);
  text("🌍 World Guessing Game", width / 2, 100);

  // little description so the player knows what they're in for
  fill(60);
  textSize(15);
  text("Test your knowledge of Da Nang, Rio & Venice!", width / 2, 155);
  text("6 questions · 10 seconds each", width / 2, 180);

  // start button — goes slightly darker when you hover over it
  let bx = width / 2, by = 270, bw = 200, bh = 54;
  let hover = mouseX > bx - bw/2 && mouseX < bx + bw/2 &&
              mouseY > by - bh/2 && mouseY < by + bh/2;
  fill(hover ? color(40, 160, 80) : color(50, 180, 90));
  rectMode(CENTER);
  rect(bx, by, bw, bh, 12);
  fill(255);
  textSize(20);
  text("▶  Start Game", bx, by);

  // tiny hint at the bottom
  fill(120);
  textSize(12);
  text("Click an answer or wait for the timer to expire", width / 2, 340);
}

// draws the actual quiz — question text, score, timer, and the 4 buttons
function showQuestion() {
  fill(0);
  textSize(22);
  text("Guessing Game 🌍", width / 2, 40);

  // score on the left, countdown on the right
  textSize(16);
  text("Score: " + score, 80, 20);
  text("Time: " + timeLeft, width - 80, 20);

  // the actual question
  textSize(18);
  text(currentQ.question, width / 2, 100);

  // loop through and draw all 4 answer options
  for (let i = 0; i < 4; i++) {
    drawOption(currentQ.options[i], width / 2, 160 + i * 50, i);
  }
}

// draws one answer button — lights up blue when you hover over it
function drawOption(textLabel, x, y, i) {
  let hover = mouseX > x - 200 && mouseX < x + 200 &&
              mouseY > y - 20 && mouseY < y + 20;
  fill(hover ? color(200, 230, 255) : 255); // blue on hover, white otherwise
  rectMode(CENTER);
  rect(x, y, 400, 40, 10);
  fill(0);
  textSize(14);
  // this converts 0→A, 1→B, 2→C, 3→D using ASCII magic
  text(String.fromCharCode(65 + i) + ") " + textLabel, x, y);
}

// handles all clicks depending on which screen we're on
function mousePressed() {
  if (gameState === "start") {
    // did they click the start button?
    let bx = width / 2, by = 270, bw = 200, bh = 54;
    if (mouseX > bx - bw/2 && mouseX < bx + bw/2 &&
        mouseY > by - bh/2 && mouseY < by + bh/2) {
      startGame();
    }
  } else if (gameState === "playing") {
    // check if they clicked any of the 4 answer buttons
    for (let i = 0; i < 4; i++) {
      if (clicked(width / 2, 160 + i * 50)) {
        checkAnswer(i);
      }
    }
  } else if (gameState === "end") {
    // play again button — sends them back to the start screen
    if (mouseX > 200 && mouseX < 400 && mouseY > 250 && mouseY < 300) {
      gameState = "start";
    }
  }
}

// quick helper — returns true if the mouse is inside a button's area
function clicked(x, y) {
  return mouseX > x - 200 && mouseX < x + 200 &&
         mouseY > y - 20 && mouseY < y + 20;
}

// called when the player picks an answer
// stops the timer, checks if they got it right, then moves on
function checkAnswer(choice) {
  clearInterval(timer); // kill the timer so it doesn't keep ticking
  if (choice === currentQ.correct) score++; // nice, they got it!
  nextQuestion();
}

// moves to the next question, or ends the game if we're out of questions
function nextQuestion() {
  index++;
  if (index >= questions.length) {
    gameState = "end"; // all done!
    return;
  }
  currentQ = questions[index]; // load the next question
  resetTimer();                // fresh 10 seconds for the new question
}

// resets the countdown to 10 and ticks down every second
// if it hits zero, it just moves to the next question automatically
function resetTimer() {
  timeLeft = 10;
  timer = setInterval(() => {
    timeLeft--;
    if (timeLeft <= 0) {
      clearInterval(timer); // stop ticking
      nextQuestion();       // times up, moving on!
    }
  }, 1000); // 1000ms = 1 second
}

// resets everything and kicks off the game fresh
function startGame() {
  score = 0;
  index = 0;
  gameState = "playing";
  currentQ = questions[index];
  resetTimer();
}

// the screen you see when all questions are done
function showEndScreen() {
  fill(0);
  textSize(28);
  text("Game Over", width / 2, 100);

  textSize(20);
  text("Final Score: " + score + " / " + questions.length, width / 2, 160);

  // win or lose message — half or more correct = you win
  let message = score >= questions.length / 2 ? "🎉 You Win!" : "😢 Try Again!";
  text(message, width / 2, 200);

  // play again button, same hover effect as the start button
  let hover = mouseX > 200 && mouseX < 400 && mouseY > 250 && mouseY < 300;
  fill(hover ? color(40, 160, 80) : color(50, 180, 90));
  rectMode(CENTER);
  rect(300, 275, 200, 50, 10);
  fill(255);
  textSize(16);
  text("Play Again", 300, 275);
}