
function navChange() {
    const nav = document.querySelector('nav');
    if (window.scrollY > 50) {
        nav.style.backgroundColor = '#2F3645';
    } else {
        nav.style.backgroundColor = '#2F3645b3';
    }
}


function reinicio() {
    location.reload();
}


const video = document.querySelector('video');
const playBtn = document.getElementById('play');
const pauseBtn = document.getElementById('pause');

if (playBtn && pauseBtn && video) {
    playBtn.addEventListener('click', () => video.play());
    pauseBtn.addEventListener('click', () => video.pause());
}

