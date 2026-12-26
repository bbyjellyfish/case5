const fontSelector = document.getElementById("fontSelector");

const fontOptions = {
    arial: "Arial, sans-serif",
    georgia: "Georgia, serif",
    verdana: "Verdana, sans-serif",
    tahoma: "Tahoma, sans-serif",
    trebuchet: "'Trebuchet MS', sans-serif",
    times: "'Times New Roman', serif"
};

fontSelector.addEventListener("change", function () {
    const selectedFont = fontSelector.value;
    const font = fontOptions[selectedFont];

    document.body.style.fontFamily = font;
});
