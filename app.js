const genBtn = document.querySelector(".gen-btn");
const numInput = document.getElementById("num-colors-input");
const formatInput = document.getElementById("color-format-input");
const palette = document.querySelector(".color-palette");

function randomHex() {
    const r = Math.floor(Math.random() * 256);
    const g = Math.floor(Math.random() * 256);
    const b = Math.floor(Math.random() * 256);

    return `#${((1 << 24) + (r << 16) + (g << 8) + b).toString(16).slice(1)}`;
}

function randomRGB() {
    const r = Math.floor(Math.random() * 256);
    const g = Math.floor(Math.random() * 256);
    const b = Math.floor(Math.random() * 256);

    return `rgb(${r}, ${g}, ${b})`;
}

function randomHSL() {
    const h = Math.floor(Math.random() * 360);
    return `hsl(${h}, 100%, 50%)`;
}
function getColor(format) {
    switch (format) {
        case "hex":
            return randomHex();
        case "rgb":
            return randomRGB();
        case "hsl":
            return randomHSL();
        default:
            return null; 
    }
}


genBtn.addEventListener("click", () => {
    const count = Number(numInput.value);
    const format = formatInput.value;

    palette.innerHTML = "";

    for (let i = 0; i < count; i++) {
        const color = getColor(format);

        const div = document.createElement("div");
        div.className =
            "h-24 w-full rounded-md flex items-center justify-center text-white font-semibold text-sm color-box";

        div.style.backgroundColor = color;
        div.innerText = color;

        palette.appendChild(div);
    }
});
