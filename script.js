/* MUSIC PLAYER */
const tracks=[
"audio/track1.mp3","audio/track2.mp3","audio/track3.mp3",
"audio/track4.mp3","audio/track5.mp3","audio/track6.mp3",
"audio/track7.mp3","audio/track8.mp3","audio/track9.mp3",
"audio/track10.mp3"
];
let currentTrack=0;
let isPlaying=false;
const audio=document.getElementById("bgMusic");
const btn=document.getElementById("musicBtn");
const vinyl=document.querySelector(".vinyl");
const nowPlaying=document.getElementById("nowPlaying");

function toggleMusic(){
if(!isPlaying){
audio.src=tracks[currentTrack];
audio.play();
btn.innerText="Пауза";
vinyl.style.animationPlayState="running";
nowPlaying.innerText="Сейчас играет: Track "+(currentTrack+1);
isPlaying=true;
}else{
audio.pause();
btn.innerText="Включить";
vinyl.style.animationPlayState="paused";
nowPlaying.innerText="нажмите чтобы включить музыку";
isPlaying=false;
}
}
audio.addEventListener("ended",()=>{
currentTrack++;
if(currentTrack>=tracks.length){currentTrack=0;}
audio.src=tracks[currentTrack];
audio.play();
nowPlaying.innerText="Сейчас играет: Track "+(currentTrack+1);
});