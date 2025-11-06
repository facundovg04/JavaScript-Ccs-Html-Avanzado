function navChange() {
    
}

const playBtn = document.getElementById("play");
const pauseBtn = document.getElementById("pause");
const video = document.querySelector("video");

if(playBtn && pauseBtn && video){
    playBtn.addEventListener("click", () => video.play());
    pauseBtn.addEventListener("click", () => video.pause());
}
