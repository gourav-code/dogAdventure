class Enemy {
    constructor(){
        this.frameX = 0;
        this.frameY = 0;
        this.fps = 20;
        this.frameInterval = 1000/this.fps;
        this.timer = 0;
        this.markedforDeletion = false;

    }
    update(deltaTime){
        this.x -= this.speedX + this.game.speed;
        this.y += this.speedY;
        if(this.timer > this.frameInterval){
            this.frameX >= this.maxFrame ? this.frameX = 0: this.frameX++;
            this.timer = 0;
        } else {
            this.timer += deltaTime;        
        }
        if(this.x + this.width < 0){
            this.markedforDeletion = true;
            this.game.gameOver = true;
        }

    }
    draw(context){
        if(this.game.debug) context.strokeRect( this.x, this.y, this.width, this.height);
        context.drawImage(this.image, this.frameX*this.width, this.frameY, this.width, this.height, this.x, this.y, this.width, this.height);
    }
    
}


export class flyingEnemy extends Enemy{
    constructor(game){
        super();
        this.game = game;
        this.width = 60;
        this.height = 44;
        this.image = document.getElementById('flyingEnemy');
        this.x = this.game.width - this.width;
        this.y = Math.random()*this.game.height*0.5;
        this.speedX = 2;
        this.speedY = 0;
        this.maxFrame = 5;
        this.angle = 0;
        this.va = Math.random()*0.1 + 0.1;
    }
    update(deltaTime){
        super.update(deltaTime);
        this.angle += this.va;
        this.y += Math.sin(this.angle);
    }

}

export class plantEnemy extends Enemy{
    constructor(game){
        super();
        this.game = game;
        this.width = 60;
        this.height = 87;
        this.image = document.getElementById('plantEnemy');
        this.x = this.game.width;
        this.y = this.game.height - this.game.groundMargin - this.height;
        this.speedX = 0;
        this.speedY = 0;
        this.maxFrame = 1;
    }

}

export class spiderEnemy extends Enemy{
    constructor(game){
        super();
        this.game = game;
        this.width = 120;
        this.height = 144;
        this.image = document.getElementById('enemy_spider_bigEnemy');
        this.x = this.game.width;
        this.y = this.game.height*0.5*Math.random();
        this.speedX = 0;
        this.speedY = Math.random() > 0.5 ? 1 : -1;
        this.maxFrame = 5;
    }
    update(deltaTime){
        super.update(deltaTime);
        if(this.y >= this.game.height - this.height - this.game.groundMargin) this.speedY *= -1;
        if(this.y < -this.height) this.markedforDeletion = true;
    }
    draw(context){
        super.draw(context);
        context.beginPath();
        context.moveTo(this.x + this.width/2, 0);
        context.lineTo(this.x + this.width/2, this.y + 50);
        context.stroke();
    }
}