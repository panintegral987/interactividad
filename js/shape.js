let bg_color = '#000000';
const PALETTE = ["red", "green", "blue"];
let x = 0, y = 0;
function setup() {
    createCanvas(windowWidth, windowHeight);
    //framerate(60);
    bg_color = random(PALETTE);
    //bg_color = PALETTE[2];
    x = random(width);
    y = random(height);
}
function draw() {
     background(bg_color);
     fill(PALETTE[0]);
     stroke(PALETTE[1]);

     rect(x, y, 100, 100);
     //ellipse (x , y, 100, 100);
     //triangle (x, y, 550, 450, 600, 500);
    x += 1;
    if (x > width) {
        x = -100;
    }
    y += 1;
    if (y > height) {
        y = -100;
    }
}
function mousePressed() {
    bg_color = random(PALETTE);
}