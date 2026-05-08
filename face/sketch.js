function setup() {
  createCanvas(400, 400);
}

function draw() {
  background(220);
  
  fill(255, 240, 199);
  stroke(255, 240, 199);
  
  ellipse(200, 200, 250, 300);
  
  fill(255, 255, 255);
  
  ellipse(120, 180, 100, 50);
  ellipse(280, 180, 100, 50);
  
  fill(0, 0, 0);
  
  ellipse(140, 180, 50, 30);
  ellipse(260, 180, 50, 30);
  
  fill(255, 0, 0);
  
  arc(200, 250, 80, 80, 0, PI + QUARTER_PI, CHORD);
}