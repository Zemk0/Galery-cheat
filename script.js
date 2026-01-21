const images = [
    'beno.png',
    'beno_high.png',
    'happy_beno.png',
    'scary_benko.png'
];

let currentIndex = 0;

function openLightbox(index) {
    currentIndex = index;
    document.getElementById('lightbox').classList.add('active');
    document.getElementById('lightboxImg').src = images[currentIndex];
    updateArrows();
    document.body.style.overflow = 'hidden';
}

function closeLightbox(event) {
    if (event.target.id === 'lightbox' || event.target.classList.contains('close')) {
        document.getElementById('lightbox').classList.remove('active');
        document.body.style.overflow = 'auto';
    }
}

function changeImage(event, direction) {
    event.stopPropagation();
    currentIndex += direction;
    document.getElementById('lightboxImg').src = images[currentIndex];
    updateArrows();
}

function updateArrows() {
    const leftArrow = document.getElementById('arrowLeft');
    const rightArrow = document.getElementById('arrowRight');

    if (currentIndex === 0) {
        leftArrow.classList.add('hidden');
    } else {
        leftArrow.classList.remove('hidden');
    }

    if (currentIndex === images.length - 1) {
        rightArrow.classList.add('hidden');
    } else {
        rightArrow.classList.remove('hidden');
    }
}