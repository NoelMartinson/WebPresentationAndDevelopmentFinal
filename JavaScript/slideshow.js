const images = [
    "Photos/tunic.jpg",
    "Photos/laika.jpg",
    "Photos/fox.jpg",
    "Photos/wolf.jpg"
];

let currentIndex = 0;

function showNextImage() {
    const slide = document.getElementById("slide");
    currentIndex = (currentIndex + 1) % images.length;
    slide.src = images[currentIndex];
}

setInterval(showNextImage, 3000);
