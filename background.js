export class Layer {
    constructor(game, width, heigth,speedModifier, image){
        this.game = game;
        this.width = width;
        this.heigth = heigth;
        this.image = image;
        this.speed = this.game.speed*speedModifier;
        this.x = 0;
        this.y = 0;
    }
    update(){
        if(this.x < -this.width) this.x = 0;
        else this.x -= this.game.speed;
    }
    draw(context){
        context.drawImage(this.image,this.x, this.y, this.width, this.heigth);
        context.drawImage(this.image,this.x+this.width-this.game.speed, this.y, this.width, this.heigth);
    }
}

export class Background {
    constructor(game){
        this.game = game;
        this.width = 1667;
        this.heigth = 550;
        this.layer1Img = new Image();
        this.layer1Img.src = 'layer-1.png';
        this.layer1 = new Layer(game, this.width, this.heigth, 0, this.layer1Img);
        this.layer2Img = new Image();
        this.layer2Img.src = 'layer-2.png';
        this.layer2 = new Layer(game, this.width, this.heigth, 0.2, this.layer2Img);
        this.layer3Img = new Image();
        this.layer3Img.src = 'layer-3.png';
        this.layer3 = new Layer(game, this.width, this.heigth, 0.4, this.layer3Img);
        this.layer4Img = new Image();
        this.layer4Img.src = 'layer-4.png';
        this.layer4 = new Layer(game, this.width, this.heigth, 0.6, this.layer4Img);
        this.layer5Img = new Image();
        this.layer5Img.src = 'layer-5.png';
        this.layer5 = new Layer(game, this.width, this.heigth, 1, this.layer5Img);
        this.backgroundLayer = [this.layer1, this.layer2, this.layer3, this.layer4, this.layer5];
    }
    update(){
        this.backgroundLayer.forEach(tmp => {
            tmp.update();
        });
    }

    draw(context){
        this.backgroundLayer.forEach(tmp => {
            tmp.draw(context);
        })
    }
}