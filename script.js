const time = document.getElementById('time')
const start = document.getElementById('start')
const reset = document.getElementById('reset')
let timeLeft = 15
let count

start.addEventListener('click', startTimer)

function startTimer(){

    if (start.textContent == "Start"){
        start.textContent = "Pause"
        displayTimer()

    }else if (start.textContent == "Pause"){
        start.textContent = "Resume"
        clearInterval(count) 

    }else if (start.textContent == "Resume"){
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
            clearInterval(count)
            timeLeft = 0
            start.textContent = "Restart"
        }    
    }, 1000);
}