const time = document.getElementById('time')
const start = document.getElementById('start')
const blink = document.getElementById('blink')
blink.style.visibility = "hidden"
const audio = new Audio("./mixkit-tick-tock-clock-close-up-1059.wav")
let timeLeft = 10
let count

start.addEventListener('click', startTimer)

function startTimer(){
    blink.style.visibility = "hidden"

    if (audio.paused && timeLeft === 10) {
        audio.currentTime = 0
        audio.play().then(() => {
            audio.pause()
            audio.currentTime = 0
        }).catch(err => console.log(err))
    }

    if (start.textContent == "Start"){
        audio.pause()
        start.textContent = "Pause"
        displayTimer()

    }else if (start.textContent == "Pause"){
        audio.pause()
        start.textContent = "Resume"
        clearInterval(count) 

    }else if (start.textContent == "Resume"){
        audio.pause()
        start.textContent = "Pause"
        displayTimer()
    }
}

function displayTimer(){
    count = setInterval(() => {
        timeLeft--
        console.log(timeLeft)
        let minute = Math.floor(timeLeft / 60)
        let second = timeLeft % 60
        time.innerText = `${String(minute).padStart(2, "0")}:${String(second).padStart(2, "0")}`

        if (timeLeft <=0){
            audio.pause()
            audio.currentTime = 0
            console.log("audio")
            audio.play()
            console.log("audio")
            startBlink()
            clearInterval(count)
            timeLeft = 10
            start.textContent = "Start"
        }    
    }, 1000);
}

function startBlink(){
    blinkInterval = setInterval(()=>{
        blink.innerText = "Time is up"
        blink.style.visibility =
        blink.style.visibility === "hidden" ? "visible" : "hidden"
    
        },500)
    setTimeout(() => {
        clearInterval(blinkInterval);
        blink.style.visibility = 'visible';
      }, 4000);
}