export function getMeasuredDemention(text, fontSize, fontStyle, fontFamily, fontWeight, textAlign, textBaseline, lineWidth, isStroke = false) {
    const canvas = document.createElement('canvas');
    canvas.style.border = "1px solid red";
    const context = canvas.getContext('2d');

    
    context.font = `${fontWeight} ${fontStyle} ${fontSize}px ${fontFamily}`;
    context.textAlign = textAlign;
    context.textBaseline = textBaseline; // Set the text baseline
    context.lineWidth = lineWidth;
    context.textBaseline = "middle";
    context.textAlign = "center";
    const metrics = context.measureText(text);

    // Set canvas width and height to some large enough values
    canvas.width = metrics.width * 2;
    canvas.height = (metrics.fontBoundingBoxAscent + metrics.fontBoundingBoxDescent) * 2;

    // Clear the canvas and draw the text
    context.clearRect(0, 0, canvas.width, canvas.height);
    context.font = `${fontWeight} ${fontStyle} ${fontSize}px ${fontFamily}`;
    context.textAlign = textAlign;
    context.textBaseline = textBaseline; // Set the text baseline
    context.lineWidth = lineWidth + 0.5;
    context.textBaseline = "middle";
    context.textAlign = "center";
    context.fillStyle = "#123456"
    context.strokeStyle = "#654321";
    context.fillText(text, canvas.width / 2, canvas.height / 2);  // Draw the text at a fixed Y position
    // if (isStroke)
        // context.strokeText(text, canvas.width / 2, canvas.height / 2);

    // Get the pixel data from the canvas
    const imageData = context.getImageData(0, 0, canvas.width, canvas.height).data;

    // Find the first and last rows with non-transparent pixels
    let firstY = -1;
    let lastY = -1;
    let firstX = -1;
    let lastX = -1;

    // Iterate over the pixel data to find non-transparent rows
    for (let y = 0; y < canvas.height; y++) {
        for (let x = 0; x < canvas.width; x++) {
            const index = (y * canvas.width + x) * 4;
            const alpha = imageData[index + 3];  // Alpha value of the pixel

            if (alpha > 0) {
                if (firstY === -1) firstY = y;  // First non-transparent pixel row
                lastY = y;  // Update last non-transparent pixel row

                if (firstX === -1 || firstX > x) firstX = x;
                if (lastX < x) lastX = x;
            }
        }
    }
    let padding = 0;

    const returnVal = {
        width: lastX - firstX + 1,
        height: lastY - firstY + 2,
        ascent: canvas.height / 2 - firstY + padding,
        descent: lastY - canvas.height / 2,
        left: canvas.width / 2 - firstX - padding,
        right: lastX - canvas.width / 2
    };
    return returnVal;
}