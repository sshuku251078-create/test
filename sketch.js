let x;
let y;

function setup() {
    createCanvas(500, 500);
    y = 200;
    x = 0;
}

function draw() {
    background(0,100,100,10);
    x = x + 5;
    if(x > height) {
        x = 0;
    }
    fill(0,255,random(255));
    noStroke();
    for (let i = 0; i < 5; i++){
        circle(i * 100,y,random(25));
   }
}
