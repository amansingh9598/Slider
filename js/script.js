const images = [
    "./images/america.jpg",
    "./images/dubai.jpg",
    "./images/india.jpg"
];

let i = 0;
const slideImage = document.getElementById("slideImage");

function showImage(i) {
    slideImage.src = images[i];
}

function nextSlide() {
    i=i+1;
    if(i==images.length){
        i=0;
    }
    showImage(i);
}

function prevSlide() {
    i=i-1;
    if(i<0){
        i=images.length-1;
    }
    showImage(i);
}

// Auto slide (optional)
setInterval(nextSlide, 3000);
