
//used lecture video, forums, and suggestions on Google regarding explosion code

// ============================================================
// GLOBAL VARIABLES
// ============================================================
var gameState = "start";
var plane;
var obstacles = [];
var clouds = [];
var lives = 3;
var score = 0;
var explosions = [];

// button sizes
var startBtn = { w: 150, h: 50 };
var retryBtn = { w: 160, h: 60 };

// ============================================================
// SETUP
// Runs once at the start. Creates the canvas and the plane.
// ============================================================
function setup() {
  createCanvas(800, 500);
  plane = new Plane();
}

// ============================================================
// DRAW LOOP
// Runs every frame. Routes to the correct screen.
// ============================================================
function draw() {
  background(135, 206, 235);

  if (gameState === "start") {
    drawStartScreen();
  } else if (gameState === "play") {
    runGame();
  } else if (gameState === "gameover") {
    drawGameOver();
  }
}

// ============================================================
// START SCREEN
// ============================================================
function drawStartScreen() {
  textAlign(CENTER, CENTER);

  textSize(40);
  fill(0);
  text("Flying Plane Game", width / 2, height / 3);

  textSize(14);
  fill(60);
  text("Directions: Protect the plane! Dodge the gray clouds and buildings in Venice. Click START to play.", width / 2, height / 3 + 50);

  var x = width / 2 - startBtn.w / 2;
  var y = height / 2;
  drawButton(x, y, startBtn.w, startBtn.h, "START");
}

// ============================================================
// GAME LOOP
// Handles score, spawning, movement, collisions, and HUD.
// ============================================================
function runGame() {
  score++;

  // spawn a new building every 60 frames (~1 second)
  if (frameCount % 60 === 0) {
    obstacles.push(new Building());
  }

  // spawn a new cloud every 90 frames (~1.5 seconds)
  if (frameCount % 90 === 0) {
    clouds.push(new Cloud());
  }

  plane.update();
  plane.show();

  // --- BUILDINGS ---
  // loop backwards so splicing does not skip items
  for (var i = obstacles.length - 1; i >= 0; i--) {
    obstacles[i].update();
    obstacles[i].show();

    // box collision: triggers if plane nose enters building rectangle
    if (plane.hitsBox(obstacles[i].x, obstacles[i].y, obstacles[i].w, obstacles[i].h)) {
      explosions.push(new Explosion(obstacles[i].x, obstacles[i].y));
      obstacles.splice(i, 1);
      loseLife();
    } else if (obstacles[i].offscreen()) {
      obstacles.splice(i, 1);
    }
  }

  // --- CLOUDS ---
  for (var j = clouds.length - 1; j >= 0; j--) {
    clouds[j].update();
    clouds[j].show();

    // circle collision: triggers if plane nose enters cloud radius
    if (plane.hitsCircle(clouds[j].x, clouds[j].y, clouds[j].size / 2)) {
      explosions.push(new Explosion(clouds[j].x, clouds[j].y));
      clouds.splice(j, 1);
      loseLife();
    } else if (clouds[j].offscreen()) {
      clouds.splice(j, 1);
    }
  }

  // --- EXPLOSIONS ---
  // update and draw each explosion, remove when animation finishes
  for (var k = explosions.length - 1; k >= 0; k--) {
    explosions[k].update();
    explosions[k].show();
    if (explosions[k].isDone()) {
      explosions.splice(k, 1);
    }
  }

  // --- HUD ---
  fill(0);
  textSize(20);
  textAlign(LEFT, CENTER);
  text("Lives: " + lives, 20, 30);

  textAlign(RIGHT, CENTER);
  text("Score: " + score, width - 20, 30);
}

// ============================================================
// GAME OVER SCREEN
// ============================================================
function drawGameOver() {
  textAlign(CENTER, CENTER);

  textSize(40);
  fill(0);
  text("Game Over", width / 2, height / 3);

  textSize(20);
  text("Final Score: " + score, width / 2, height / 2 - 40);

  var x = width / 2 - retryBtn.w / 2;
  var y = height / 2;
  drawButton(x, y, retryBtn.w, retryBtn.h, "RETRY");
}

// ============================================================
// DRAW BUTTON
// Renders a rounded rectangle with centered label text.
// ============================================================
function drawButton(x, y, w, h, label) {
  rectMode(CORNER);
  fill(255);
  stroke(0);
  rect(x, y, w, h, 12);
  fill(0);
  noStroke();
  textAlign(CENTER, CENTER);
  textSize(20);
  text(label, x + w / 2, y + h / 2);
}

// ============================================================
// CLICK HANDLING
// Detects clicks on START and RETRY buttons.
// ============================================================
function mousePressed() {
  var startX = width / 2 - startBtn.w / 2;
  var startY = height / 2;
  var retryX = width / 2 - retryBtn.w / 2;
  var retryY = height / 2;

  if (gameState === "start") {
    if (mouseX > startX && mouseX < startX + startBtn.w &&
        mouseY > startY && mouseY < startY + startBtn.h) {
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
// START / RESET GAME
// Resets all variables back to their initial state.
// ============================================================
function startGame() {
  gameState = "play";
  lives = 3;
  score = 0;
  obstacles = [];
  clouds = [];
  explosions = [];
}

// ============================================================
// LOSE LIFE
// Decrements lives and triggers game over when lives hit 0.
// ============================================================
function loseLife() {
  lives--;
  if (lives <= 0) {
    gameState = "gameover";
  }
}

// ============================================================
// PLANE
// The player's aircraft, controlled by mouse position.
// Drawn as a white triangle pointing right.
// ============================================================
function Plane() {
  this.x = 100;
  this.y = height / 2;
  this.size = 30;

  // move plane to follow the mouse, constrained to canvas edges
  this.update = function() {
    this.x = constrain(mouseX, 0, width);
    this.y = constrain(mouseY, 0, height);
  };

  // draw plane as a white triangle
  this.show = function() {
    fill(255);
    noStroke();
    triangle(
      this.x,      this.y,
      this.x - 20, this.y + 10,
      this.x - 20, this.y - 10
    );
  };

  // box collision: checks if plane nose is inside a rectangle
  // ox/oy are CENTER-based (rectMode CENTER), edges computed from center
  this.hitsBox = function(ox, oy, ow, oh) {
    var left   = ox - ow / 2;
    var right  = ox + ow / 2;
    var top    = oy - oh / 2;
    var bottom = oy + oh / 2;
    return (this.x > left && this.x < right &&
            this.y > top  && this.y < bottom);
  };

  // circle collision: checks if plane nose is within cloud radius
  this.hitsCircle = function(cx, cy, r) {
    return dist(this.x, this.y, cx, cy) < r;
  };
}

// ============================================================
// BUILDING
// Obstacle scrolling in from the right, anchored to the bottom.
// Random width and height each spawn.
// ============================================================
function Building() {
  this.w = random(60, 100);
  this.h = random(100, 300);
  this.x = width;
  this.y = height - this.h / 2;
  this.speed = 11;

  this.update = function() {
    this.x -= this.speed;
  };

  this.show = function() {
    fill(245, 233, 193);
    rectMode(CENTER);
    rect(this.x, this.y, this.w, this.h);
  };

  this.offscreen = function() {
    return this.x < -this.w;
  };
}

// ============================================================
// CLOUD
// Obstacle scrolling in from the right at a random height.
// Made of three overlapping ellipses for a puffy look.
// ============================================================
function Cloud() {
  this.x = width;
  this.y = random(50, height - 200);
  this.size = random(50, 90);
  this.speed = 17;

  this.update = function() {
    this.x -= this.speed;
  };

  this.show = function() {
    fill(230, 233, 235);
    noStroke();
    ellipse(this.x,      this.y,      this.size);
    ellipse(this.x + 20, this.y + 10, this.size * 0.8);
    ellipse(this.x - 20, this.y + 10, this.size * 0.8);
  };

  this.offscreen = function() {
    return this.x < -50;
  };
}

// ============================================================
// EXPLOSION
// Particle burst at the collision point.
// 20 particles fly outward and fade over 30 frames.
// ============================================================
function Explosion(x, y) {
  this.x = x;
  this.y = y;
  this.lifetime = 30;
  this.age = 0;
  this.particles = [];

  // create 20 particles with random velocities and sizes
  for (var i = 0; i < 20; i++) {
    this.particles.push({
      x: x,
      y: y,
      vx: random(-5, 5),
      vy: random(-5, 5),
      size: random(4, 12)
    });
  }

  // move each particle and apply gravity each frame
  this.update = function() {
    this.age++;
    for (var i = 0; i < this.particles.length; i++) {
      var p = this.particles[i];
      p.x += p.vx;
      p.y += p.vy;
      p.vy += 0.2;
    }
  };

  // draw each particle, fading out as age increases
  this.show = function() {
    var alpha = map(this.age, 0, this.lifetime, 255, 0);
    noStroke();
    for (var i = 0; i < this.particles.length; i++) {
      var p = this.particles[i];
      // larger particles are orange, smaller ones are yellow
      if (p.size > 8) {
        fill(color(255, 120, 0, alpha));
      } else {
        fill(color(255, 220, 0, alpha));
      }
      ellipse(p.x, p.y, p.size);
    }
  };

  this.isDone = function() {
    return this.age >= this.lifetime;
  };
}