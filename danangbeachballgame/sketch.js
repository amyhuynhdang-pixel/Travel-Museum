// ============================================================
// BEACH BALL PADDLE GAME
// Keep the beach ball from hitting the ground!
// ============================================================

var gameState = "start";
var ball;
var paddle;
var score = 0;
var hiScore = 0;

var playBtn  = { w: 150, h: 50 };
var retryBtn = { w: 160, h: 60 };

function setup() {
  createCanvas(800, 500);
  ball   = new Ball();
  paddle = new Paddle();
}

function draw() {
  drawBeachBackground();

  if (gameState === "start") {
    drawStartScreen();
  } else if (gameState === "play") {
    runGame();
  } else if (gameState === "gameover") {
    drawGameOver();
  }
}

// ============================================================
// BEACH BACKGROUND
// Simple sky, ocean strip, and sand — nothing more.
// ============================================================
function drawBeachBackground() {
  // sky
  background(135, 206, 235);

  // ocean strip
  noStroke();
  fill(65, 145, 210);
  rect(0, height * 0.65, width, height * 0.12);

  // sand
  fill(237, 210, 140);
  rect(0, height * 0.75, width, height * 0.25);
}

// ============================================================
// START SCREEN
// ============================================================
function drawStartScreen() {
  fill(255, 255, 255, 170);
  noStroke();
  rectMode(CENTER);
  rect(width / 2, height / 2, 420, 210, 16);
  rectMode(CORNER);

  textAlign(CENTER, CENTER);
  fill(20, 80, 160);
  textSize(34);
  text("Beach Ball Bounce!", width / 2, height / 2 - 65);

  fill(40);
  textSize(14);
  text("Move your mouse to slide the paddle.", width / 2, height / 2 - 20);
  text("Don't let the ball hit the sand!", width / 2, height / 2 + 2);

  var x = width / 2 - playBtn.w / 2;
  var y = height / 2 + 35;
  drawButton(x, y, playBtn.w, playBtn.h, "PLAY");
}

// ============================================================
// GAME LOOP
// ============================================================
function runGame() {
  score++;

  paddle.update();
  paddle.show();

  ball.update();
  ball.checkPaddleCollision(paddle);
  ball.show();

  // ball fell below canvas — game over
  if (ball.y - ball.r > height) {
    if (score > hiScore) { hiScore = score; }
    gameState = "gameover";
  }

  // HUD
  noStroke();
  fill(255, 255, 255, 180);
  rectMode(CORNER);
  rect(10, 10, 130, 28, 6);
  fill(20, 80, 160);
  textSize(15);
  textAlign(LEFT, CENTER);
  text("Score: " + score, 18, 24);
}

// ============================================================
// GAME OVER SCREEN
// ============================================================
function drawGameOver() {
  fill(255, 255, 255, 170);
  noStroke();
  rectMode(CENTER);
  rect(width / 2, height / 2, 360, 220, 16);
  rectMode(CORNER);

  textAlign(CENTER, CENTER);
  fill(200, 40, 40);
  textSize(36);
  text("Game Over!", width / 2, height / 2 - 68);

  fill(30);
  textSize(19);
  text("Score: " + score,  width / 2, height / 2 - 20);
  text("Best:  " + hiScore, width / 2, height / 2 + 8);

  var x = width / 2 - retryBtn.w / 2;
  var y = height / 2 + 45;
  drawButton(x, y, retryBtn.w, retryBtn.h, "RETRY");
}

// ============================================================
// DRAW BUTTON
// ============================================================
function drawButton(x, y, w, h, label) {
  rectMode(CORNER);
  fill(30, 120, 220);
  stroke(10, 60, 160);
  strokeWeight(2);
  rect(x, y, w, h, 12);
  fill(255);
  noStroke();
  textAlign(CENTER, CENTER);
  textSize(22);
  text(label, x + w / 2, y + h / 2);
}

// ============================================================
// CLICK HANDLING
// ============================================================
function mousePressed() {
  var playX  = width / 2 - playBtn.w / 2;
  var playY  = height / 2 + 35;
  var retryX = width / 2 - retryBtn.w / 2;
  var retryY = height / 2 + 45;

  if (gameState === "start") {
    if (mouseX > playX && mouseX < playX + playBtn.w &&
        mouseY > playY && mouseY < playY + playBtn.h) {
      startGame();
    }
  }

  if (gameState === "gameover") {
    if (mouseX > retryX && mouseX < retryX + retryBtn.w &&
        mouseY > retryY && mouseY < retryY + retryBtn.h) {
      startGame();
    }
  }
}

// ============================================================
// START / RESET
// ============================================================
function startGame() {
  gameState = "play";
  score = 0;
  ball   = new Ball();
  paddle = new Paddle();
}

// ============================================================
// BALL
// Simple circle with alternating colored wedges.
// ============================================================
function Ball() {
  this.r  = 20;
  this.x  = width / 2;
  this.y  = height / 3;
  this.vx = random(3, 5) * (random() > 0.5 ? 1 : -1);
  this.vy = 3;

  this.update = function() {
    this.x += this.vx;
    this.y += this.vy;

    // slowly speed up over time
    this.vy += 0.003;

    // bounce off left and right walls
    if (this.x - this.r < 0) {
      this.x = this.r;
      this.vx *= -1;
    }
    if (this.x + this.r > width) {
      this.x = width - this.r;
      this.vx *= -1;
    }

    // bounce off top wall
    if (this.y - this.r < 0) {
      this.y = this.r;
      this.vy *= -1;
    }
  };

  this.checkPaddleCollision = function(p) {
    var withinX = this.x + this.r > p.x && this.x - this.r < p.x + p.w;
    var hitsTop = this.y + this.r >= p.y && this.y + this.r <= p.y + p.h + 6;
    if (withinX && hitsTop && this.vy > 0) {
      this.vy *= -1;
      this.vy -= 0.5;
      this.y = p.y - this.r;
      // angle the bounce based on where ball hits the paddle
      var hitPos = (this.x - p.x) / p.w;
      this.vx = map(hitPos, 0, 1, -6, 6);
    }
  };

  // draw as a simple circle with two colored halves
  this.show = function() {
    noStroke();
    // left half — red
    fill(255, 60, 60);
    arc(this.x, this.y, this.r * 2, this.r * 2, HALF_PI, -HALF_PI, PIE);
    // right half — blue
    fill(60, 120, 255);
    arc(this.x, this.y, this.r * 2, this.r * 2, -HALF_PI, HALF_PI, PIE);
    // top stripe — yellow
    fill(255, 220, 40);
    arc(this.x, this.y, this.r * 2, this.r * 2, -PI * 0.2, PI * 0.2, PIE);
    // bottom stripe — white
    fill(240, 240, 240);
    arc(this.x, this.y, this.r * 2, this.r * 2, PI * 0.8, PI * 1.2, PIE);
    // thin outline
    noFill();
    stroke(180);
    strokeWeight(1);
    ellipse(this.x, this.y, this.r * 2);
  };
}

// ============================================================
// PADDLE
// Short flat bar the player moves with the mouse.
// ============================================================
function Paddle() {
  this.w = 100;
  this.h = 12;
  this.x = width / 2 - this.w / 2;
  this.y = height - 75;

  this.update = function() {
    this.x = constrain(mouseX - this.w / 2, 0, width - this.w);
  };

  this.show = function() {
    noStroke();
    fill(200, 80, 80);
    rect(this.x, this.y, this.w, this.h, 6);
  };
}