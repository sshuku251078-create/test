let x;
let y;

function setup() {
    createCanvas(400, 400);
    x =0;
    y =200;
}

function draw() {
    background(220);
    x = x + 5;
    if (x > width) {
        x = 0;                       
    }
    // y = y + 5;
    circle(x,y,50);
    
}
