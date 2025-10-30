import {states} from './states.js';
import {Standing_left, Standing_right, Sitting_left, Sitting_right,
     Running_left, Running_right, Jumping_left, Jumping_right,
     Falling_left, Falling_right } from './states.js'

export default class Player {
    constructor(game){
        this.game = game;
        this.gameWidth = this.game.width;
        this.gameHeight = this.game.height;
        this.states = [new Standing_left(this), new Standing_right(this),
            new Sitting_left(this), new Sitting_right(this), new Running_left(this),
            new Running_right(this),new Jumping_left(this), new Jumping_right(this),
            new Falling_left(this), new Falling_right(this)];
        this.currentState = this.states[1];
        this.img = document.getElementById('dogImg');
        this.width = 200;
        this.height = 181.83;
        this.x = 0;
        this.y = this.gameHeight - this.height - this.game.groundMargin;
        this.hitBoxRadius = this.width/4 + 12;
        this.hitBoxX = this.x+this.width/2 + 10;
        this.hitBoxY = this.y + this.height/2;
        this.frameX = 0;
        this.frameY = 0;
        this.maxframeX = 5;
        this.weight = 1.2;
        this.speed = 0;
        this.maxfriction = 1;
        this.acceleration = 2;
        this.maxSpeed = 30;
        this.vy = 0;
        this.fps = 60;
        this.maxInterval = 1000/this.fps;
        this.currentTime = 0;

    }
    decreaseSpeed(){
        if(this.speed != 0){
            if(Math.abs(this.speed) > this.maxfriction) this.speed += -1*(Math.abs(this.speed)/this.speed) * this.maxfriction
            else this.speed = 0;
        }
    }
    update(input, deltaTime){
        this.hitBoxX = this.x+this.width/2 + 10;
        this.hitBoxY = this.y + this.height/2;
        this.collision();
        this.currentState.handleInput(input);
        if(this.currentTime >= this.maxInterval){
            
            this.frameX > this.maxframeX ? this.frameX = 0 : this.frameX++;
            this.currentTime = 0;
        } else {
            this.currentTime += deltaTime;
        }
        // console.log(Math.floor(this.gameWidth/2), this.x, this.speed);
        
        if(this.x <= 0 ) this.x = 0;
        else if(this.x >= this.gameWidth - this.width) this.x = this.gameWidth - this.width;
        this.x += this.speed;
        
        if(this.onGround()){
            this.decreaseSpeed();
        }
        
        this.y += this.vy;
        if(!this.onGround()) this.vy += this.weight;
        else this.vy = 0;
        
        if(this.y > this.gameHeight - this.height) this.y = this.gameHeight - this.height;
    }
    setState(state, speed){
        this.currentState = this.states[state];
        this.game.speed = this.game.gameSpeedMax * speed;
        this.currentState.enter();
    }
    onGround(){
        return this.y >= this.gameHeight - this.height - this.game.groundMargin;
    }
    draw(context){
        if(this.game.debug){
            context.beginPath();
            context.arc(this.x+this.width/2 + 10, this.y + this.height/2, this.width/4 + 12, 0, 2*Math.PI);
            context.stroke();
        }
        context.drawImage(this.img, this.width*this.frameX, this.height*this.frameY, this.width, this.height, this.x, this.y, this.width, this.height);
    }
    collision(){
        this.game.enemy.forEach(tmp => {
            const closetX = Math.max(tmp.x, Math.min(this.hitBoxX, tmp.x + tmp.width));
            const closetY = Math.max(tmp.y, Math.min(this.hitBoxY, tmp.y + tmp.height));

            const distance = (this.hitBoxX - closetX)**2 + (this.hitBoxY - closetY)**2;

            if(distance <= this.hitBoxRadius**2){
                // console.log('hello');
                this.game.score++;
                tmp.markedforDeletion = true;
            }
        })
    }
}