class CanvasText {
    constructor(text, x, y, options = {}) {
        // Set text properties
        this.text = text;
        this.x = x;
        this.y = y;
        this.fontSize = options.fontSize || 20;
        this.fontFamily = options.fontFamily || 'Arial';
        this.fontWeight = options.fontWeight || '';
        this.fontStyle = options.fontStyle || '';
        this.fill = options.fill || '#000000';
        this.stroke = options.stroke || null;
        this.strokeWidth = options.strokeWidth || 0;
        this.textAlign = options.textAlign || 'center'; // 'left', 'center', 'right'
        this.textBaseline = options.textBaseline || 'middle'; // Default baseline
        const tempCanvas = document.createElement('canvas');
        this.ctx = tempCanvas.getContext('2d');
        this.outline = 0;
        this.color = "#FFFFFF";
        this.fillable = true;
        this.gradient = false;
        this.mask = true;
        this.gap = 0;
        this.degree = 0;
        this.transX = 0;
        this.transY = 0;
        this.startFill = "";
        this.middleFill = "";
        this.endFill = "";
        this.strokeMode = true;
        this.fillMode = true;
        this.startPos = { x: 0, y: 0 };
        this.endPos = { x: 0, y: 0 };
        this.clipPos = [0, 0, 0, 0];
        this.strokeComposite = "source-over";
        this.canvasWidth = 1280;
        this.canvasHeight = 720;
    }

    draw(ctx) {

        ctx.save();
        ctx.font = `${this.fontWeight} ${this.fontStyle} ${this.fontSize}px ${this.fontFamily}`;
        ctx.textAlign = this.textAlign;
        ctx.textBaseline = this.textBaseline;
        ctx.lineWidth = this.outline;
        ctx.strokeStyle = this.color;
        const measuredHeight = this.getMeasuredHeight();
        const measuredWidth = this.getMeasuredWidth();

        let fill = this.fill;
        if (this.gradient) {
            const g = ctx.createLinearGradient(this.startPos.x, this.startPos.y, this.endPos.x, this.endPos.y);
            g.addColorStop(0, this.startFill);
            g.addColorStop(0.5, this.middleFill);
            g.addColorStop(1, this.endFill);
            fill = g;
            this.color = g;
        }
        ctx.fillStyle = fill;
        if (this.mask) {
            const path = new Path2D();
            path.rect(-this.canvasWidth, -this.canvasHeight, this.canvasWidth * 2, this.canvasWidth * 2);
            path.rect(this.clipPos[0], this.clipPos[1], this.clipPos[2], this.clipPos[3]);
            ctx.clip(path, 'evenodd');
        }
        if (this.fillMode)
            ctx.fillText(this.text, this.x, this.y);
        if (this.strokeMode) {
            ctx.strokeStyle = fill;
            if (this.strokeComposite != "source-over") {
                const offCanv = document.createElement("canvas");
                const ctxTemp = offCanv.getContext('2d');
                offCanv.width = this.canvasWidth;
                offCanv.height = this.canvasHeight;
                ctxTemp.font = `${this.fontWeight} ${this.fontStyle} ${this.fontSize}px ${this.fontFamily}`;
                ctxTemp.textAlign = this.textAlign;
                ctxTemp.textBaseline = this.textBaseline;
                ctxTemp.lineWidth = this.outline;
                if (this.gradient) {
                    const g = ctxTemp.createLinearGradient(this.startPos.x + offCanv.width / 2, this.startPos.y + offCanv.height / 2, this.endPos.x + offCanv.width / 2, this.endPos.y + offCanv.height / 2);
                    g.addColorStop(0, this.startFill);
                    g.addColorStop(0.5, this.middleFill);
                    g.addColorStop(1, this.endFill);
                    fill = g;
                }
                ctxTemp.strokeStyle = fill;
                ctxTemp.fillText(this.text, offCanv.width / 2 + this.x, offCanv.height / 2 + this.y);
                ctxTemp.globalCompositeOperation = this.strokeComposite;
                ctxTemp.strokeText(this.text, offCanv.width / 2 + this.x, offCanv.height / 2 + this.y);
                ctxTemp.globalCompositeOperation = "source-over";
                ctx.drawImage(offCanv, 0 - offCanv.width / 2, 0 - offCanv.height / 2);
                
            } else {
                ctx.strokeText(this.text, this.x, this.y);
            }
        }
        ctx.restore();
    }

    // New method to measure the width of the text
    getMeasuredWidth() {
        // Set font styles to ensure accurate measurement
        this.ctx.font = `${this.fontWeight} ${this.fontStyle} ${this.fontSize}px ${this.fontFamily}`;
        this.ctx.textAlign = this.textAlign;
        this.ctx.textBaseline = this.textBaseline; // Set the text baseline
        return this.ctx.measureText(this.text).width;
    }

    getMeasuredHeight() {
        this.ctx.font = `${this.fontWeight} ${this.fontStyle} ${this.fontSize}px ${this.fontFamily}`;
        this.ctx.textAlign = this.textAlign;
        this.ctx.textBaseline = this.textBaseline; // Set the text baseline
        const metrics = this.ctx.measureText(this.text);
        return metrics.actualBoundingBoxAscent + metrics.actualBoundingBoxDescent;
    }
}


export default CanvasText;