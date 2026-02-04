import CanvasContainer from './components/CanvasContainer';
import CanvasText from './components/CanvasText';
import GradientController from './components/GraientController';
import { getMeasuredDemention } from './utils';


class TextStack extends CanvasContainer {
    constructor(text, canvasWidth, canvasHeight, params) {
        super();
        this.text = text;
        this.textCount = 4;
        this.mask = true;
        this.mirror = true;
        this.distance = 0.3;
        this.fontSize = params.fontSize || 120;
        this.fontFamily = params.fontFamily || "Arial";
        this.fontStyle = "";
        this.fontWeight = "";
        this.fill = "#00FF00";
        this.strokeStyle = "#00FF00";
        this.strokeWidth = 2;
        this.gradient = false;
        this.showGradientControl = true;
        this.gap = 0;
        this.angle = 90;

        this.echoStyles = ["#00FFFF", "#00FFFF", "#00FFFF", "#00FFFF", "#00FFFF"];
        this.echoMode = "stroke";
        this.mainMode = "fill";

        this.gradientStart = "#00FF00";
        this.gradienMiddle = "#FF0000"
        this.gradientEnd = "#0000FF";

        this.mainText = new CanvasText(text);
        this.controller = new GradientController();
        this.controller.set(0, -100 / 2, 0, 100 / 2, 7);
        this.addChild(this.mainText);
        this.addChild(this.controller);

        this.stackContainer = new CanvasContainer();

        this.canvasWidth = canvasWidth;
        this.canvasHeight = canvasHeight;

        this.startPos = { x: 0, y: -50 };
        this.endPos = { x: 0, y: 50 };
        this.region = {x1: 0, x2: 0, y1: 0, y2: 0}
        this.isDrawing = false;
        this.controlType = null;
        this.startPointX = 0;
        this.startPointY = 0;

        // Bind event handlers to the current instance
        this.handleMouseDown = this.handleMouseDown.bind(this);
        this.handleMouseUp = this.handleMouseUp.bind(this);
        this.handleMouseMove = this.handleMouseMove.bind(this);

        this.ctx = null;
    }

    // Method to initialize event listeners
    initEventListeners(canvas, ctx) {
        this.ctx = ctx;
        canvas.addEventListener("mousedown", this.handleMouseDown);
        canvas.addEventListener("mouseup", this.handleMouseUp);
        canvas.addEventListener("mousemove", this.handleMouseMove);
    }

    resetTextStackAndIText() {
        if (this.ctx == null)
            return;
        this.ctx.clearRect(0,0,this.canvasWidth, this.canvasHeight);
        this.drawStack(this.ctx);
    }

    handleMouseDown(e) {
        let mouseX = e.offsetX;
        let mouseY = e.offsetY;
        let isContain = this.isContain(mouseX, mouseY);

        if (isContain == 1 || isContain == 2) {
            this.draging = true;
            this.startPointX = mouseX;
            this.startPointY = mouseY;
            this.controlType = isContain;
            this.controller.isMouseOn = isContain;
            this.resetTextStackAndIText();
            return;
        }
        this.draging = false;
    }

    handleMouseUp(e) {
        this.draging = false;
        this.controller.isMouseOn = 0;
        document.getElementById("canvas").style.cursor = "default";
        this.resetTextStackAndIText();
    }

    handleMouseMove(e) {
        if (this.draging) {
            let oY = e.offsetY - this.startPointY,
                oX = e.offsetX - this.startPointX;

            this.setControllerPosition(oX, oY, this.controlType == 1);

            this.startPointY = e.offsetY;
            this.startPointX = e.offsetX;

            if (!this.isDrawing) this.resetTextStackAndIText();
        } else {
            let isContain = this.isContain(e.offsetX, e.offsetY);
            if (isContain == 1 || isContain == 2)
                document.getElementById("canvas").style.cursor = "pointer";
            else
                document.getElementById("canvas").style.cursor = "default";
        }
    }

    setText(text) {
        this.text = text;
        this.mainText.text = text;
    }

    computeRegion (x, y) {
        if (x < this.region.x1) this.region.x1 = x;
        if (x > this.region.x2) this.region.x2 = x;
        if (y < this.region.y1) this.region.y1 = y;
        if (y > this.region.y2) this.region.y2 = y;
    }

    drawStack(ctx) {
        this.isDrawing = true;
        this.region.x1 = this.canvasWidth;
        this.region.y1 = this.canvasHeight;
        this.region.x2 = this.region.y2 = 0;

        const m = getMeasuredDemention(this.text, this.fontSize, this.fontStyle, this.fontFamily, this.fontWeight, "center", "middle", this.strokeWidth, this.mainMode == "stroke")
        this.setTextAttribute(this.mainText, true, false);
        this.mainText.clipPos[0] = -m.left;
        this.mainText.clipPos[1] = -m.ascent;
        this.mainText.clipPos[2] = m.width;
        this.mainText.clipPos[3] = m.height;
        this.mainText.fill = this.fill;
        this.mainText.x = 0;
        this.mainText.y = 0;
        this.computeRegion(0, 0);
        this.mainText.mask = false;
        this.mainText.gradient = this.gradient;
        if (this.mainMode == 'stroke') {
            this.mainText.outline = this.strokeWidth;
            this.mainText.color = this.strokeStyle;
            this.mainText.fillMode = false;
            this.mainText.strokeMode = true;
            this.mainText.strokeComposite = "source-in";
        }
        else {
            this.mainText.fillMode = true;
            this.mainText.strokeMode = false;
            this.mainText.strokeComposite = "source-over";
        }

        this.controller.isVisible = this.gradient;
        this.controller.isShow = this.showGradientControl;
        this.controller.startFill = this.gradientStart;
        this.controller.middleFill = this.gradienMiddle;
        this.controller.endFill = this.gradientEnd;

        this.addStackText();

        if (this.mirror) {
            this.transX = this.canvasWidth / 2;
            this.transY = this.canvasHeight / 2;
            this.stackContainer.transX = this.canvasWidth / 2;
            this.stackContainer.transY = this.canvasHeight / 2;
        
        }
        else {
            let offsetX = this.canvasWidth/2 - (this.region.x1 + this.region.x2)/2
            let offsetY = this.canvasHeight/2 - (this.region.y1 + this.region.y2)/2;
            this.transX =  offsetX;
            this.transY =  offsetY;
            this.stackContainer.transY = offsetY;
            this.stackContainer.transX = offsetX;
        }
        
        this.stackContainer.draw(ctx);
        this.draw(ctx);
        this.isDrawing = false;
    }

    addStackText() {
        const m = getMeasuredDemention(this.text, this.fontSize, this.fontStyle, this.fontFamily, this.fontWeight, "center", "middle", this.strokeWidth, this.echoMode == "stroke")
        this.stackContainer.removeAllChildren();
        for (let i = this.textCount; i > 0; i--) {
            let bText = new CanvasText(this.text);
            this.setTextAttribute(bText, this.mask);
            bText.color = this.echoStyles[i - 1];
            bText.fill = this.echoStyles[i - 1];
            const d = this.fontSize * this.distance * i ;
            const a = Math.PI * this.angle / 180;
            bText.x = Math.cos(a) * d + this.gap * Math.cos(a) * i;
            bText.y = Math.sin(a) * d + this.gap * Math.sin(a) * i;
            bText.clipPos[0] = bText.x - m.left - this.distance * this.fontSize * Math.cos(a);
            bText.clipPos[1] = bText.y - m.ascent - this.distance * this.fontSize * Math.sin(a);
            bText.clipPos[2] = m.width;
            bText.clipPos[3] = m.height;
            this.stackContainer.addChild(bText);
            this.computeRegion(bText.clipPos[0], bText.clipPos[1]);
            this.computeRegion(bText.clipPos[0] + this.distance * Math.cos(a) + bText.clipPos[2], bText.clipPos[1] + bText.clipPos[3] - this.distance * Math.sin(a));


            if (this.mirror) {
                let tText = new CanvasText(this.text);
                this.setTextAttribute(tText, this.mask);
                tText.color = this.echoStyles[i - 1];
                tText.fill = this.echoStyles[i - 1];
                tText.x = -Math.cos(a) * d - this.gap * Math.cos(a) * i;
                tText.y = -Math.sin(a) * d - this.gap * Math.sin(a) * i;
                tText.clipPos[0] = tText.x - m.left + this.distance * this.fontSize * Math.cos(a);
                tText.clipPos[1] = tText.y - m.ascent + this.distance * this.fontSize * Math.sin(a);
                tText.clipPos[2] = m.width;
                tText.clipPos[3] = m.height;
                this.stackContainer.addChild(tText);
                this.computeRegion(tText.clipPos[0], tText.clipPos[1]);
                this.computeRegion(tText.clipPos[0] + tText.clipPos[2], tText.clipPos[1] + tText.clipPos[3]);
            }
        }
    }

    setTextAttribute(text, fillable = true, isEchor = true) {
        text.text = this.text;
        text.fontFamily = this.fontFamily;
        text.fontSize = this.fontSize - 0;
        text.fontStyle = this.fontStyle;
        text.fontWeight = this.fontWeight;
        text.outline = this.strokeWidth;
        text.color = this.strokeStyle;
        text.fill = "#FFFFFF";
        text.textBaseline = "middle";
        text.textAlign = "center";
        text.fillable = fillable;
        text.gap = this.gap;
        text.mask = this.mask;
        text.gradient = this.gradient;
        text.startFill = this.gradientStart;
        text.middleFill = this.gradienMiddle;
        text.endFill = this.gradientEnd;
        text.startPos = this.startPos;
        text.endPos = this.endPos;
        text.canvasHeight = this.canvasHeight;
        text.canvasWidth = this.canvasWidth;
        if (isEchor) {
            if (this.echoMode == 'stroke') {
                text.fillMode = false;
                text.strokeMode = true;
                text.strokeComposite = "source-in";
            }
            else {
                text.fillMode = true;
                text.strokeMode = false;
                text.strokeComposite = "source-over";
            }
        }

    }

    isContain(x, y) {

        return this.controller.isContain(x - this.transX, y - this.transY);
    }

    setControllerPosition(x, y, isTop) {
        this.controller.setControllerPosition(x, y, isTop);
        this.startPos = { x: this.controller.tx, y: this.controller.ty }
        this.endPos = { x: this.controller.bx, y: this.controller.by }
    }

    getCotrollerPosition(isTop = true) {
        return this.controller.getControllerPosition(isTop);
    }
}

export default TextStack;