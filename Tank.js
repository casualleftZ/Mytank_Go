class  Tank{
    constructor(x,y,blood,life,speed,defense,direction){
        
        this.x =x;
        this.y =y;
        this.blood = blood;
        this.life = life;
        this.speed =speed ;
        this.defense = defense;
        this.direction = direction;
       // this.canvas1= canvas1;
        //this.canvas2 = canvas2;
    }
    
    //重新设置坐标
    setXy(x,y){
        if(x>=0||x<25){
            this.x = x;
        }else throw new Error('刚刷的坦克x轴飞了');
        if(y>=0||y<25){
            this.y =y;
        }else throw new Error('刚刷的坦克y轴飞了');
        
    }
    setX(x){
        if(x>=0||x<25){
            this.x = x;
        }else throw new Error('刚刷的坦克x轴飞了');
    }
    setY(y){
        if(y>=0||y<25){
            this.y =y;
        }else throw new Error('刚刷的坦克y轴飞了');
    }

    getX(){
        return this.x;
    }
    getY(){
        return this.y;
    }
    
    setBlood(blood){
        this.blood = blood;
    }
    getBlood(){
        return this.blood;
    }

    setLife(life){
        this.life = life;
    }
    getLife(){
        return this.life;
    }
    setSpeed(speed){
        this.speed = speed;
    }
    getSpeed(){
        return this.speed;
    }
    setStronger(defense){
        this.defense = defense
    }
    getdefende(){
        return this.defense
    }
    setDirection(direction){
        if(direction<0||direction>4){
            throw new Error('方向传递错误')
        } else{
             this.direction =direction
        }
       
    }
    getDirection(){
        return this.direction;
    }
}

class MyTank extends Tank{
    
    constructor(){
        super();
        this.x=9;
        this.y=24;
        //0:上，1：下，2：左，3：右
        this.direction = 2;
        
    }
}
