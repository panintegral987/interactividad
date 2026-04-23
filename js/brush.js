let color = "black";
let stroke_weight = 55;
let coordinates = [];
function setup() {
    createCanvas(windowWidth, windowHeight);
}
function draw() {
    background(255);
    stroke(color);
    strokeWeight(stroke_weight);
    //fill(0);
    noFill();
    beginShape();
    for (let i = 0; i < coordinates.length; i++) {
        let coord = coordinates[i];
        vertex(coord.x, coord.y);
    }
    endShape();
}
function mousePressed() {
    coordinates.push({x: mouseX, y: mouseY});
}
function mouseDragged() {
    coordinates.push({x: mouseX, y: mouseY});
}
function windowResized() {
    resizeCanvas(windowWidth, windowHeight);
}