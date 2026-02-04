import CanvasContainer from "./CanvasContainer";
import CanvasCircle from "./CanvasCircle";

export default class GradientController {
    constructor (topx, topy, bottomx, bottomy, radius) {
        this.container = new CanvasContainer();
        this.tCircle = new CanvasCircle();
        this.bCircle = new CanvasCircle();
        this.tx = topx;
        this.ty = topy;
        this.bx = bottomx;
        this.by = bottomy;
        this.strokeColor = "#00FFFF";

        this.circleRadius = radius;
        this.bCircle.radius = radius;
        this.tCircle.radius = radius;
        this.tCircle.lineWidth = 1;
        this.bCircle.lineWidth = 1;
        this.tCircle.strokeStyle = this.strokeColor;
        this.bCircle.strokeStyle = this.strokeColor;

        this.isVisible = false;
        this.isShow = true;
        this.startFill = "#00FF00";
        this.endFill = "#FF0000";
        this.middleFill = "#0000FF";

        this.toffsetX = 0;
        this.toffsetY = 0;
        this.boffsetX = 0;
        this.boffsetY = 0;

        this.isMouseOn = false;
    }

    set (topx, topy, bottomx, bottomy, radius) {
        this.tx = topx;
        this.ty = topy;
        this.bx = bottomx;
        this.by = bottomy;
       
        this.circleRadius = radius;
        this.bCircle.radius = radius;
        this.tCircle.radius = radius;
        this.tCircle.lineWidth = 1;
        this.bCircle.lineWidth = 1;
    }

    draw(ctx) {
        if (!this.isVisible || !this.isShow)
            return;
        this.tCircle.x = this.tx;
        this.tCircle.y = this.ty;
        this.bCircle.x = this.bx;
        this.bCircle.y = this.by;
        
        switch (this.isMouseOn) {
            case 1:
                this.tCircle.radius = 8;
                break;
            case 2:
                this.bCircle.radius = 8;
                break;
            default:
                this.tCircle.radius = 5;
                this.bCircle.radius = 5;
                break;
        }
        
        ctx.fillStyle = "#0000FF";
        ctx.strokeStyle = "#0000FF";
        ctx.fillStyle = this.strokeColor;
        ctx.beginPath();
        ctx.moveTo(this.tCircle.x, this.tCircle.y);
        ctx.lineTo(this.bCircle.x, this.bCircle.y);
        ctx.lineWidth = 2;
        ctx.stroke();
        ctx.closePath();
        this.tCircle.fillStyle = this.startFill;
        this.bCircle.fillStyle = this.endFill;
        this.bCircle.strokeStyle = this.startFill;
        this.tCircle.strokeStyle = this.endFill;
        this.tCircle.draw(ctx);
        this.bCircle.draw(ctx);
    }

    isContain(x, y) {
        
        this.tCircle.x = this.tx;
        this.tCircle.y = this.ty;
        this.bCircle.x = this.bx;
        this.bCircle.y = this.by;

        // const d1 = Math.sqrt((this.tCircle.x - x) * (this.tCircle.x - x) + (this.tCircle.y - y) * (this.tCircle.y - y), 2);
        // const d2 = Math.sqrt((this.bCircle.x - x) * (this.bCircle.x - x) + (this.bCircle.y - y) * (this.bCircle.y - y), 2);
        const offset = 5;
        const d1 = Math.abs(x - this.tCircle.x) < (this.circleRadius + offset) && Math.abs(y - this.tCircle.y) < (this.circleRadius + offset)
        const d2 = Math.abs(x - this.bCircle.x) < (this.circleRadius + offset) && Math.abs(y - this.bCircle.y) < (this.circleRadius + offset)

        if (d1)
            return 1;// top
        else if (d2) {
            return 2;//bottom
        }
        else
            return 0;
    }

    getControllerPosition (isTop = true) {
        return {
            x: isTop ? this.tCircle.x : this.bCircle.x,
            y: isTop ? this.tCircle.y : this.tCircle.y
        }
    }

    setControllerPosition(x, y, isTop) {
        if (isTop) {
            this.tx += x;
            this.ty += y;
        } else {
            this.bx += x;
            this.by += y;
        }
    }
}