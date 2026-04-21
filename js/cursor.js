let x = 0, y = 0;
let stroke_color = '#000000';
let stroke_width = 1;
let fill_color = '#ffffff';
let size = 42;

function setup() {
    createCanvas(windowWidth, windowHeight);
    background(0);
}
function draw() {
    background(0, 50);
    updateColor();
    updateSize();
    stroke(stroke_color);
    strokeWeight(stroke_width);
    fill(fill_color);
    ellipse(mouseX, mouseY, size, size);    
}
function windowResized() {
    resizeCanvas(windowWidth, windowHeight);
}
function updateColor() {
    fill_color = map(mouseX, 0, width, 255, 0);
    stroke_color = map(mouseX, 0, height, 0, 255);
    stroke_weight = map(mouseY, 0, height, 1, 10);
}
function updateSize() {
    size = map(mouseY, 0, height, 10, 100);
}