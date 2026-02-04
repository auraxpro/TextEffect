class CanvasContainer {
    constructor(parent) {
        this.children = []; // Array to store child objects
        this.x = 0;
        this.y = 0;
        this.transX = 0;
        this.transY = 0;
        this.degree = 0;
        this.parent = parent;
    }

    addChild(child) {
        // Add a drawable child to the container
        this.children.push(child);
        child.parent = this;
    }

    removeChild(child) {
        // Remove a specific child from the container
        this.children = this.children.filter(c => c !== child);
    }

    removeAllChildren() {
        // Remove all children from the container
        this.children = [];
    }

    setTransform(x, y, degree = 0) {
        // Set container's position and degree
        this.transX = x;
        this.transY = y;
        this.degree = degree;
    }

    draw(ctx) {
        // Save the canvas state before applying transformations
        ctx.save();
        ctx.translate(this.transX, this.transY);
        ctx.rotate((this.degree * Math.PI) / 180);

        // Draw each child in the container
        this.children.forEach(child => child.draw(ctx));

        // Restore the canvas state to remove transformations
        ctx.restore();
    }
}

export default CanvasContainer;