let canvas, ctx;
let canvasBg, ctxBg;

let particlesArray;
let bgShapesArray;

//resize event
function onResize(){
    canvas.width = window.innerWidth*window.devicePixelRatio;
    canvas.height = window.innerHeight*window.devicePixelRatio;
    canvasBg.width = window.innerWidth;
    canvasBg.height = window.innerHeight;
    init();
}


//create particle
class Particle {
    constructor(x, y, directionX, directionY, size, color){
        this.x = x;
        this.y = y;
        this.directionX = directionX;
        this.directionY = directionY;
        this.size = size;
        this.color = color;
    }
    //method to draw individual particle
    draw() {
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI*2, false);
        ctx.fillStyle = this.color;
        ctx.fill();
    }
    //check particle position, move the particle, draw the particle
    update() {
        //check if particle is still within canvas
        if(this.x > canvas.width+10 || this.x < -10) {
            this.directionX = -this.directionX;
        }
        if(this.y > canvas.height+10 || this.y < -10) {
            this.directionY = -this.directionY;
        }
        this.x += this.directionX;
        this.y += this.directionY;

        //draw particle
        this.draw();
    }
}

class ShapeBg {
    constructor(x, y, directionX, directionY, size, color, growth){
        this.x = x;
        this.y = y;
        this.directionX = directionX;
        this.directionY = directionY;
        this.size = size;
        this.color = color;
        this.growth = growth;
    }
    //method to draw individual shape
    draw() {
        ctxBg.beginPath();
        ctxBg.arc(this.x, this.y, this.size, 0, Math.PI*2, false);
        ctxBg.fillStyle = this.color;
        ctxBg.fill();
    }

    //update for the blobs in the background
    update() {
        //check if particle is still within canvas
        if(this.x > canvas.width+10 || this.x < -10) {
            this.directionX = -this.directionX;
        }
        if(this.y > canvas.height+10 || this.y < -10) {
            this.directionY = -this.directionY;
        }
        this.x += this.directionX;
        this.y += this.directionY;

        
        //change direction
        let chance = Math.round((Math.random()*100));
        if(!chance){
            this.directionX = (Math.random()*0.25) - 0.125;
            this.directionY = (Math.random()*0.25) - 0.125;

            this.growth=!this.growth;
        }

        if(this.size<10){
            this.growth=true;
        }
        else if(this.size>(canvas.width+canvas.height)*0.1){
            this.growth=false;
        }

        if(this.growth){
            this.size+=0.1;
        }
        else{
            this.size-=0.1;
        }

        //draw the shape
        this.draw();
    }
}

//create particle array
function init() {  
    //home-works change the vh height in :root
    document.documentElement.style.setProperty('--mobile-height', `${window.innerHeight * 0.01}px`)
    //

    canvas = document.getElementById("canvasStars");
    ctx = canvas.getContext("2d");
    // canvas.width = window.innerWidth*window.devicePixelRatio;//MEILLEUR RESOLUTION
    // canvas.height = window.innerHeight*window.devicePixelRatio;//MEILLEUR RESOLUTION
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight


    canvasBg = document.getElementById("canvasBg");
    ctxBg = canvasBg.getContext("2d");
    canvasBg.width = window.innerWidth;
    canvasBg.height = window.innerHeight;

    particlesArray = [];
    // let nbOfParticles = (canvas.height*canvas.width)/100000;//MEILLEURE RESOLUTION
    let nbOfParticles = (canvas.height*canvas.width)/40000;
    for(let i=0; i<nbOfParticles; i++){
        // let size = Math.floor((Math.random()*6))+4;//MEILLEUR RESOLUTION
        let size = Math.floor((Math.random()*3))+2;//nb between 2 and 4
        // let x = (Math.random()*((canvas.width - size*2) - (size*2)) + size*2);//MEILLEUR RESOLUTION
        // let y = (Math.random()*((canvas.height - size*2) - (size*2)) + size*2);//MEILLEUR RESOLUTION
        let x = (Math.random()*((innerWidth- size*2) - (size*2)) + size*2);
        let y = (Math.random()*((innerHeight - size*2) - (size*2)) + size*2);
        let directionX = (Math.random()) - 0.5; //entre -0.5 et 0.5
        let directionY = (Math.random()) - 0.5;
        let color = 'rgba(255,255,255,0.4)';

        particlesArray.push(new Particle(x,y,directionX,directionY,size,color));
    }

    bgShapesArray = [];
    const bgColors = ["#080403", "#281811"];
    let nbOfShapes = Math.floor((Math.random()*4))+6;//entre 6 et 10
    for(let i=0; i<nbOfShapes; i++){
        let x = (Math.random()*innerWidth);
        let y = (Math.random()*innerHeight);
        let directionX = (Math.random()*0.25) - 0.125;
        let directionY = (Math.random()*0.25) - 0.125;
        
        let nbColor = Math.floor((Math.random()*bgColors.length));
        let color = bgColors[nbColor];
        let size = Math.floor((Math.random()*((canvas.height+canvas.width)/8)))+((canvas.height+canvas.width)/20);

        let growth = Math.round(Math.random());

        bgShapesArray.push(new ShapeBg(x,y,directionX,directionY,size,color, growth));
    }
    //shapes les plus claires
    nbOfShapes = Math.floor((Math.random()*4))+2;//entre 2 et 6
    for(let i=0; i<4; i++){
        let x = (Math.random()*innerWidth);
        let y = (Math.random()*innerHeight);
        let directionX = (Math.random()*0.25) - 0.125;
        let directionY = (Math.random()*0.25) - 0.125;
        let size = Math.floor((Math.random()*((canvas.height+canvas.width)/16)))+((canvas.height+canvas.width)/40);
        let growth = Math.round(Math.random());

        let color = "#4D3324";

        bgShapesArray.push(new ShapeBg(x,y,directionX,directionY,size,color, growth));
    }

    ctxBg.filter=`blur(${(canvasBg.height+canvasBg.width)*0.04}px)`;
    for(let i=0; i<bgShapesArray.length; i++) {
        bgShapesArray[i].draw();
    }
}

//animation loop
function animate() {
    // ctx.clearRect(0,0,canvas.width, canvas.height);//MEILLEURE RESOLUTION
    ctx.clearRect(0,0,innerWidth, innerHeight);
    for(let i=0; i<particlesArray.length; i++) {
        particlesArray[i].update();
    }

    timeOutAnimation = setTimeout(function() { 
        homeAnimation = requestAnimationFrame(animate);
    }, 1000/24);
    // homeAnimation = requestAnimationFrame(animate);

    // console.log('plup')
}