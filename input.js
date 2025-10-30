export default class InputHandler{
    constructor(game){
        this.lastKey = '';
        this.game = game;
        window.addEventListener('keydown', (tmp) => {
            switch(tmp.key){
                case "ArrowLeft":
                    this.lastKey = 'PRESS left';
                    break
                case "ArrowRight":
                    this.lastKey = 'PRESS right';
                    break
                case "ArrowDown":
                    this.lastKey = 'PRESS down';
                    break
                case "ArrowUp":
                    this.lastKey = 'PRESS up';
                    break
                case 'd':
                    this.game.debug = !this.game.debug;
                    break;
            }
        });

        window.addEventListener('keyup', (tmp) => {
            switch(tmp.key){
                case "ArrowLeft":
                    this.lastKey = 'RELEASE left';
                    break
                case "ArrowRight":
                    this.lastKey = 'RELEASE right';
                    break
                case "ArrowDown":
                    this.lastKey = 'RELEASE down';
                    break
                case "ArrowUp":
                    this.lastKey = 'RELEASE up';
                    break
            }
        });
        
    }
}