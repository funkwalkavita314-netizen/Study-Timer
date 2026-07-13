console.log("hellow lets start")
let time = 0;
let timer;


function updateTimer(){
    let hours = Math.floor(time/3600);
    let minutes = Math.floor((time % 3600) / 60);
    let seconds = time % 60;

    hours = hours < 10 ? '0' + hours : hours ;
    minutes = minutes < 10 ? '0' + minutes : minutes;
    seconds = seconds < 10 ? '0' + seconds : seconds;
    document.getElementById('timer').innerText = `${hours}:${minutes}:${seconds}`;
}

function startTimer(){
    timer = setInterval(() =>{
            time++;
            updateTimer();
    }, 1000);
}
function pauseTimer(){
    clearInterval(timer);
}

function resetTimer(){
    clearInterval(timer);
    time = 0;
    updateTimer();
}


const quotes = [
    "Success comes from consistency.",
    "Small steps every day matter.",
    "Discipline beats motivation.",
    "Focus on progress, not perfection .",
    "Dream big and work quietly."
];

function changeQuote(){
    let random = Math.floor(Math.random() * quotes.length);

    document.getElementById("quote").innerText = quotes[random];
}


updateTimer();