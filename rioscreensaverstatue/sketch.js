var clouds = [];
var planeX = -50; // airplane starting position

function setup() {
  createCanvas(800, 500);

  // create 5 clouds at random starting positions
  for (var i = 0; i < 5; i++) {
    clouds.push({
      x: random(width),
      y: random(40, 180),
      size: random(60, 110),
      speed: random(0.4, 1.0)
    });
  }
}

function draw() {
  drawBackground();
  drawClouds();
  drawPlane();
  drawStatue();
}

// ============================================================
// BACKGROUND — flat sky, sun, mountains, ground
// ============================================================
function drawBackground() {
  background(135, 195, 235);
  noStroke();

  // sun with soft glow
  fill(255, 240, 130, 60);
  ellipse(680, 90, 100, 100);
  fill(255, 230, 80);
  ellipse(680, 90, 65, 65);

  // farthest mountain — left, lightest
  fill(110, 150, 90);
  triangle(0, 500, 150, 330, 350, 500);

  // back mountain — right
  fill(90, 130, 75);
  triangle(450, 500, 650, 310, 800, 500);

  // main Corcovado mountain — center, darkest
  fill(55, 95, 45);
  triangle(180, 500, 400, 265, 620, 500);

  // ground
  fill(45, 85, 38);
  rect(0, 415, width, 85);

  // ground highlight strip
  fill(60, 105, 50);
  rect(0, 415, width, 10);
}

// ============================================================
// CLOUDS — simple white puffs that drift right and wrap
// ============================================================
function drawClouds() {
  noStroke();
  fill(255, 255, 255, 220);
  for (var i = 0; i < clouds.length; i++) {
    var c = clouds[i];
    c.x += c.speed;
    if (c.x - c.size > width) { c.x = -c.size; }

    ellipse(c.x,                  c.y,      c.size);
    ellipse(c.x + c.size * 0.4,  c.y + 10, c.size * 0.65);
    ellipse(c.x - c.size * 0.4,  c.y + 10, c.size * 0.65);
  }
}

// ============================================================
// AIRPLANE — emoji flies across the sky left to right
// ============================================================
function drawPlane() {
  planeX += 3;
  if (planeX > width + 50) {
    planeX = -50;
  }

  fill(150, 150, 150);
  noStroke();
  triangle(planeX + 30, 100, planeX, 92, planeX, 108);
}

// ============================================================
// STATUE — blocky rectangle silhouette
// ============================================================
function drawStatue() {
  var cx = 400;
  var base = 270;

  noStroke();
  fill(237, 241, 247);

  // pedestal
  rect(cx - 10, base, 20, 15);

  // body
  rect(cx - 8, base - 45, 16, 45);

  // arms
  rect(cx - 55, base - 38, 110, 10);

  // head
  rect(cx - 6, base - 55, 12, 11);

  // title text
  fill(255, 255, 255);
  noStroke();
  textAlign(CENTER, CENTER);
  textSize(22);
  text("Rio's Christ the Redeemer", width / 2, height - 25);
}