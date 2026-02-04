import TextStack from "./TextStack";

var isFontLoadding = false;
var textStack = new TextStack("", 0, 0, {});
var canvas = null, ctx = null;
var draging = false;
var startPointX = 0, startPointY = 0;
var controlType = 1;// 1 = top, 2 = bottom;
var loadedFonts = [];
// var textStack = null;

document.addEventListener("DOMContentLoaded", function () {
    init();
});

function init() {
    // Get the canvas and its context
    canvas = document.getElementById("canvas");
    ctx = canvas.getContext("2d");

    // Add a transformableText.
    const parameters = {
        text: "Testing",
        textCount: 0,
        fontSize: 120,
        fontWeight: "",
        fontStyle: "",
        fontFamily: "aamonoline",
        fill: "#00FF00FF",
        stroke: "",
        strokeWidth: 0,
        charSpacing: 0,

        x: 150,
        y: 150,
    };

    textStack = new TextStack("Testing", canvas.width, canvas.height, parameters);
    textStack.initEventListeners(canvas, ctx);
    resetTextStackAndIText();
}

function resetTextStackAndIText() {
    if (isFontLoadding)
        return;
    ctx.clearRect(0, 0, canvas.width, canvas.height); // Clear the canvas
    textStack.drawStack(ctx);
}


document.getElementById("mainColor").addEventListener("change", (e) => {
    textStack.fill = document.getElementById("mainColor").value;
    textStack.strokeStyle = document.getElementById("mainColor").value;
    resetTextStackAndIText();
});

document.getElementById("echoMode").addEventListener("change", (e) => {
    textStack.echoMode = document.getElementById("echoMode").value;
    resetTextStackAndIText();
});

document.getElementById("mainMode").addEventListener("change", (e) => {
    textStack.mainMode = document.getElementById("mainMode").value;
    resetTextStackAndIText();
});

document.getElementById("echo1Color").addEventListener("change", (e) => {
    textStack.echoStyles[0] = document.getElementById("echo1Color").value;
    resetTextStackAndIText();
});

document.getElementById("echo2Color").addEventListener("change", (e) => {
    textStack.echoStyles[1] = document.getElementById("echo2Color").value;
    resetTextStackAndIText();
});

document.getElementById("echo3Color").addEventListener("change", (e) => {
    textStack.echoStyles[2] = document.getElementById("echo3Color").value;
    resetTextStackAndIText();
});

document.getElementById("echo4Color").addEventListener("change", (e) => {
    textStack.echoStyles[3] = document.getElementById("echo4Color").value;
    resetTextStackAndIText();
});

document.getElementById("echo5Color").addEventListener("change", (e) => {
    textStack.echoStyles[4] = document.getElementById("echo5Color").value;
    resetTextStackAndIText();
});

document.getElementById("gradientStartColor").addEventListener("change", (e) => {
    textStack.gradientStart = document.getElementById("gradientStartColor").value;
    resetTextStackAndIText();
});

document.getElementById("gradientMiddleColor").addEventListener("change", (e) => {
    textStack.gradienMiddle = document.getElementById("gradientMiddleColor").value;
    resetTextStackAndIText();
});

document.getElementById("gradientEndColor").addEventListener("change", (e) => {
    textStack.gradientEnd = document.getElementById("gradientEndColor").value;
    resetTextStackAndIText();
});

document.getElementById("checkMirror").addEventListener("change", (event) => {
    textStack.mirror = document.getElementById("checkMirror").checked;
    resetTextStackAndIText();
});

document.getElementById("checkMask").addEventListener("change", (event) => {
    textStack.mask = document.getElementById("checkMask").checked;
    resetTextStackAndIText();

});
document.getElementById("checkGradient").addEventListener("change", (event) => {
    textStack.gradient = document.getElementById("checkGradient").checked;
    resetTextStackAndIText();
});
document.getElementById("checkShowControl").addEventListener("change", (event) => {
    textStack.showGradientControl = document.getElementById("checkShowControl").checked;
    resetTextStackAndIText();
});

document.getElementById("rangeWeight").addEventListener("input", (event) => {
    textStack.textCount = parseInt(document.getElementById("rangeWeight").value);
    resetTextStackAndIText();
});

document.getElementById("rangeDecorationDistance").addEventListener("input", (event) => {
    textStack.distance = parseInt(document.getElementById("rangeDecorationDistance").value) / 100;
    resetTextStackAndIText();
});


document.getElementById("rangeGap").addEventListener("input", (event) => {
    textStack.gap = parseInt(document.getElementById("rangeGap").value);
    resetTextStackAndIText();
});

document.getElementById("rangeFontSize").addEventListener("input", (event) => {
    textStack.fontSize = parseInt(document.getElementById("rangeFontSize").value);
    resetTextStackAndIText();
});

document.getElementById("rangeStroke").addEventListener("input", (event) => {
    textStack.strokeWidth = parseInt(document.getElementById("rangeStroke").value) * 2;
    resetTextStackAndIText();
});

document.getElementById("rangeAngle").addEventListener("input", (event) => {
    textStack.angle = parseInt(document.getElementById("rangeAngle").value);
    resetTextStackAndIText();
});

document.getElementById("areaText").addEventListener("change", (event) => {
    textStack.text = document.getElementById("areaText").value;
    resetTextStackAndIText();
});

//Switched from change to click.  This means that even if the value of selectTextAlign starts off as left, 
//but TextStack1 is initialized to center, it will detect the change to left when selectTextAlign 
//is switched from left to left.  Given that this interface is temporary and will be replaced, it serves it's
//function for now.

document.getElementById("selectFontFamily").addEventListener("change", (event) => {
    var previousFont = textStack.fontFamily;
    textStack.fontFamily = document.getElementById("selectFontFamily").value;
    function loadAndUse(font) {
        var myfont = new FontFaceObserver(font)
        isFontLoadding = true;
        myfont.load()
            .then(function () {
                isFontLoadding = false;
                loadedFonts.push(textStack.fontFamily);
                resetTextStackAndIText();
            }).catch(function (e) {
                isFontLoadding = false;
                console.error('font loading failed ' + font);
                document.getElementById("selectFontFamily").value = previousFont;
            });
    }
    if (loadedFonts.indexOf(textStack.fontFamily) > 0)
        resetTextStackAndIText();
    else
        loadAndUse(textStack.fontFamily);

});

document.getElementById("selectFontWeight").addEventListener("change", (event) => {
    textStack.fontWeight = document.getElementById("selectFontWeight").value;
    resetTextStackAndIText();
});

document.getElementById("selectFontStyle").addEventListener("change", (event) => {
    textStack.fontStyle = document.getElementById("selectFontStyle").value;
    resetTextStackAndIText();
});
