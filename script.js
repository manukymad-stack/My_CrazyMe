const face = document.getElementById("face");
const hair = document.getElementById("hair");
const eyeLeft = document.getElementById("eye-left");
const eyeRight = document.getElementById("eye-right");
const mouth = document.getElementById("mouth");

const skinColorInput = document.getElementById("skin-color");
const hairColorInput = document.getElementById("hair-color");
const eyeColorInput = document.getElementById("eye-color");
const randomBtn = document.getElementById("random-btn");
const downloadBtn = document.getElementById("download-btn");

// Modifier les couleurs en direct
skinColorInput.addEventListener("input", () => {
    face.setAttribute("fill", skinColorInput.value);
});

hairColorInput.addEventListener("input", () => {
    hair.querySelector("rect").setAttribute("fill", hairColorInput.value);
});

eyeColorInput.addEventListener("input", () => {
    eyeLeft.setAttribute("fill", eyeColorInput.value);
    eyeRight.setAttribute("fill", eyeColorInput.value);
});

// Bouton aléatoire
randomBtn.addEventListener("click", () => {
    const colors = ["#F5CBA7", "#D2B48C", "#8D5524", "#FFE0BD"];
    const hairColors = ["#000000", "#663300", "#FFCC00", "#FF6600"];
    const eyeColors = ["#000000", "#663300", "#3366FF", "#33CC33"];

    face.setAttribute("fill", colors[Math.floor(Math.random() * colors.length)]);
    hair.querySelector("rect").setAttribute("fill", hairColors[Math.floor(Math.random() * hairColors.length)]);
    const eyeColor = eyeColors[Math.floor(Math.random() * eyeColors.length)];
    eyeLeft.setAttribute("fill", eyeColor);
    eyeRight.setAttribute("fill", eyeColor);
});

// Télécharger PNG
downloadBtn.addEventListener("click", () => {
    const svg = document.getElementById("avatar");
    const serializer = new XMLSerializer();
    const source = serializer.serializeToString(svg);

    const canvas = document.createElement("canvas");
    canvas.width = 200;
    canvas.height = 200;
    const ctx = canvas.getContext("2d");

    const img = new Image();
    img.onload = () => {
        ctx.drawImage(img, 0, 0);
        const link = document.createElement("a");
        link.download = "avatar.png";
        link.href = canvas.toDataURL("image/png");
        link.click();
    };
    img.src = 'data:image/svg+xml;base64,' + btoa(source);
});
