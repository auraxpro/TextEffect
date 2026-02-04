class CanvasCircle {
    constructor(x, y, radius) {
        this.x = x;
        this.y = y;
        this.radius = radius;
        this.fillStyle = "#FFFFFF";
        this.strokeStyle = "#00FFFF";
        this.lineWidth = 5;
    }

    draw(ctx) {
        ctx.beginPath();
        ctx.lineWidth = 2;
        ctx.arc(this.x, this.y, this.radius * 2, 0, Math.PI * 2);
        ctx.strokeStyle = this.strokeStyle;
        ctx.stroke();
        ctx.closePath();
        ctx.beginPath();
        // ctx.strokeStyle = this.strokeStyle;
        ctx.arc(this.x, this.y, this.radius * 2 - 3, 0, Math.PI * 2);
        ctx.fillStyle = this.fillStyle;
        ctx.fill();
        ctx.closePath();
    }
}

export default CanvasCircle;