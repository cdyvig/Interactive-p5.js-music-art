function setup() {
  createCanvas(500, 500);
  textAlign(CENTER);
  textWrap(WORD);
  textSize(10);
  osc = new p5.Oscillator;
  osc.freq("c4");
} 

let isOn = false;
let pitch = 48

function mousePressed() {
  if (!isOn) {
    osc.start();
    userStartAudio();
  } else {
    userStopAudio();
  }
  isOn = !isOn;
}

function keyPressed() {
  
}

function draw(){ 
  background(220); 
  text('click to hear a sine wave shape', 0, 10, 100);
}
