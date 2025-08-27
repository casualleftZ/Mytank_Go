/**
 * 后面八个参数位精灵图截取的图片
 * 图片大小224*32
 * sx sy精灵图裁剪的坐标
 * dx dy在画布画的位置
 * / */
class Blocks{
    constructor(dengji,xueliang,qiangdu/*,sx,sy,sWidth,sHeight,dx,dy,dWidth,dHeight*/){
        this.dengji = dengji;  //类别
       // 0黑， 1墙，2铁，3草，4海，5雪地
        this.xueliang = xueliang;
        this.qiangdu = qiangdu;
    //     this.sx= sx;
    //     this.sy =sy;
    //     this.sWidth =sWidth;
    //     this.sHeight =sHeight;
    //     this.dx = dx;
    //     this.dy =dy;
    //     this.dWidth = dWidth;
    //     this.dHeight = dHeight;
    }

    // draw(){
    //     var img = new image();
    //     img.src = this.tupian;
    //     bgCtx.drawImage(img,sx,sy,sWidth,sHeight,dx,dy,dWidth,dHeight)
    // }


}