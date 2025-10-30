import Player from "./player.js";
import InputHandler from "./input.js";
import { Background } from "./background.js";
import { flyingEnemy, plantEnemy, spiderEnemy } from "./enemy.js";
import { UI } from "./UI.js";

window.addEventListener('load', () => {
    const loading = document.getElementById('loading');
    loading.style.display = 'none';
    const canvas = document.getElementById('myCanvas');
    const ctx = canvas.getContext('2d');
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    class Game{
        constructor(width, height){
            this.width = width;
            this.height = height;
            this.groundMargin = 50;
            this.debug = true;
            this.speed = 0;
            this.gameOver = false;
            this.score = 0;
            this.gameSpeedMax = 3;
            this.input = new InputHandler(this);
            this.player = new Player(this);
            this.background = new Background(this);
            this.UI = new UI(this);
            this.enemy = [];
            this.enemyInterval = 1000;
            this.enemyTimer = 0;
            this.fontColor = 'black';

        }
        update(timeStamp){
            
            let deltaTime = timeStamp - lastTime;
            lastTime = timeStamp;
            this.player.update(this.input.lastKey, deltaTime);
            this.background.update();
            if(this.enemyTimer > this.enemyInterval){
                this.addEnemy();
                this.enemyTimer = 0;
            } else {
                this.enemyTimer += deltaTime;
            }

            this.enemy.forEach(tmp => {
                tmp.update(deltaTime);
                if(tmp.markedforDeletion) this.enemy.splice(this.enemy.indexOf(tmp), 1);
                else(tmp.x < -tmp.width)
            });
            
            
        }
        addEnemy(){
            if(this.speed > 0 && Math.random() < 0.5) this.enemy.push(new plantEnemy(this));
            else if(this.speed > 0) this.enemy.push(new spiderEnemy(this));
            this.enemy.push(new flyingEnemy(this));
        }
        draw(context){
            this.background.draw(context);
            this.player.draw(context);
            this.enemy.forEach(tmp =>{
                tmp.draw(context);
            });
            this.UI.draw(context);
        }
    }
    
    const game = new Game(canvas.width, canvas.height)
    
    let lastTime = 0;
    
    function animate(timeStamp){
        ctx.clearRect(0,0,canvas.width, canvas.height);
        
        game.update(timeStamp);
        game.draw(ctx);
        
        if(!game.gameOver) requestAnimationFrame(animate);
    }
    animate(0);

});