export const states = {
    STANDING_LEFT: 0,
    STANDING_RIGHT: 1,
    SITTING_LEFT: 2,
    SITTING_RIGHT: 3,
    RUNNING_LEFT: 4,
    RUNNING_RIGHT: 5,
    JUMPING_LEFT: 6,
    JUMPING_RIGHT: 7,
    FALLING_LEFT: 8,
    FALLING_RIGHT: 9,

}

class State {
    constructor(state){
        this.state = state;
    }
}

export class Standing_left extends State {
    constructor(player){
        super('STANDING LEFT');
        this.player = player;
    }
    enter(){
        this.player.frameY = 1;
        this.player.maxframeX = 5;
    }
    handleInput(input){
        if(input === 'PRESS right') this.player.setState(states.RUNNING_RIGHT, 1);
        else if(input === 'PRESS down' && this.player.onGround()) this.player.setState(states.SITTING_LEFT, 0);
        else if(input === 'PRESS left') this.player.setState(states.RUNNING_LEFT, 1);
        else if(input === 'PRESS up') this.player.setState(states.JUMPING_LEFT, 1);
    }

}


export class Standing_right extends State {
    constructor(player){
        super('STANDING RIGHT');
        this.player = player;
    }
    enter(){
        this.player.frameY = 0;
        this.player.maxframeX = 5;
    }
    handleInput(input){
        if(input === 'PRESS left') this.player.setState(states.RUNNING_LEFT, 1);
        else if(input === 'PRESS down' && this.player.onGround()) this.player.setState(states.SITTING_RIGHT, 0);
        else if(input === 'PRESS right') this.player.setState(states.RUNNING_RIGHT, 1);
        else if(input === 'PRESS up') this.player.setState(states.JUMPING_RIGHT, 1);
    }
}

export class Sitting_left extends State {
    constructor(player){
        super('SITTING LEFT');
        this.player = player;
    }
    enter(){
        this.player.frameY = 9;
        this.player.maxframeX = 3;
    }
    handleInput(input){
        if(input === 'PRESS right') this.player.setState(states.SITTING_RIGHT, 0);
        else if(input === 'PRESS up') this.player.setState(states.STANDING_LEFT, 0);
    }

}

export class Sitting_right extends State {
    constructor(player){
        super('SITTING RIGHT');
        this.player = player;
    }
    enter(){
        this.player.frameY = 8;
        this.player.maxframeX = 3;
    }
    handleInput(input){
        if(input === 'PRESS left') this.player.setState(states.SITTING_LEFT, 0);
        else if(input === 'PRESS up') this.player.setState(states.STANDING_RIGHT, 0);
    }
}

export class Jumping_left extends State {
    constructor(player){
        super('JUMPING LEFT');
        this.player = player;
    }
    enter(){
        this.player.frameY = 3;
        this.player.maxframeX = 5;
        if ( this.player.onGround()) this.player.vy -= 30;
        // this.player.speed = -1*this.player.maxSpeed*0.5;
    }
    handleInput(input){
        if(input === 'PRESS right') this.player.setState(states.JUMPING_RIGHT, 1);
        else if(input === 'RELEASE up' && !this.player.onGround()) this.player.setState(states.FALLING_LEFT, 1);
        else if(this.player.onGround()) this.player.setState(states.STANDING_LEFT, 0);
    }
}

export class Jumping_right extends State {
    constructor(player){
        super('JUMPING RIGHT');
        this.player = player;
    }
    enter(){
        this.player.frameY = 2;
        this.player.maxframeX = 5;
        if(this.player.onGround()) this.player.vy -= 30;
        // this.player.speed = this.player.maxSpeed*0.5;
    }
    handleInput(input){
        if(input === 'PRESS left') this.player.setState(states.JUMPING_LEFT, 1);
        else if(input === 'RELEASE up' && !this.player.onGround()) this.player.setState(states.FALLING_RIGHT, 1);
        else if(this.player.onGround()) this.player.setState(states.STANDING_RIGHT, 0);
    }
}
//-----------------------Falling----------------------
export class Falling_left extends State {
    constructor(player){
        super('FALLING LEFT');
        this.player = player;
    }
    enter(){
        this.player.frameY = 11;
        this.player.frame = 0;
        this.player.maxframeX = 5;
    }
    handleInput(input){
        if(this.player.onGround()) this.player.setState(states.STANDING_LEFT, 0);
        else if(input === 'PRESS down') this.player.decreaseSpeed();
        else if(input === 'PRESS left') this.player.vy += this.player.acceleration;
        
    }
}
export class Falling_right extends State {
    constructor(player){
        super('FALLING RIGHT');
        this.player = player;
    }
    enter(){
        this.player.frameY = 10;
        this.player.frame = 0;
        this.player.maxframeX = 5;
    }
    handleInput(input){
        if(this.player.onGround()) this.player.setState(states.STANDING_RIGHT, 0);
        else if(input === 'PRESS down') this.player.decreaseSpeed();
        else if(input === 'PRESS left') this.player.vy += this.player.acceleration;
    }
}

// ---------------Running ----------------------------
export class Running_left extends State {
    constructor(player){
        super('RUNNING LEFT');
        this.player = player;
    }
    enter(){
        // this.player.frameX = 0;
        this.player.frameY = 7;
        this.player.maxframeX = 7;
        if(this.player.speed > 0) this.player.speed = 0;    
        if(Math.abs(this.player.speed) < this.player.maxSpeed){
            this.player.speed -= this.player.acceleration;
        } else {
            this.player.speed = this.player.maxSpeed;
        }

    }
    handleInput(input){
        if(input === 'PRESS right') this.player.setState(states.RUNNING_RIGHT, 1);
        else if(input === 'PRESS left') this.player.setState(states.RUNNING_LEFT, 1);
        else if(input === 'RELEASE left'&& this.player.speed == 0) this.player.setState(states.STANDING_LEFT, 0);
        else if(input === 'PRESS down' && this.player.onGround()) this.player.setState(states.SITTING_LEFT, 0);
        else if(input === 'PRESS up') this.player.setState(states.JUMPING_LEFT, 1);
    }
}

export class Running_right extends State {
    constructor(player){
        super('RUNNING RIGHT');
        this.player = player;
    }
    enter(){
        this.player.frameY = 6;
        this.player.maxframeX = 7;
        if(this.player.speed < 0) this.player.speed = 0;    
        if(Math.abs(this.player.speed) < this.player.maxSpeed){
            this.player.speed += this.player.acceleration;
        } else {
            this.player.speed = this.player.maxSpeed;
        }
    }
    handleInput(input){
        if(input === 'PRESS left') this.player.setState(states.RUNNING_LEFT, 1);
        else if(input === 'RELEASE right' && this.player.speed == 0) this.player.setState(states.STANDING_RIGHT, 0);
        else if(input === 'PRESS right') this.player.setState(states.RUNNING_RIGHT, 1);
        else if(input === 'PRESS down' && this.player.onGround()) this.player.setState(states.SITTING_RIGHT, 0);
        else if(input === 'PRESS up') this.player.setState(states.JUMPING_RIGHT, 1);
    }
}