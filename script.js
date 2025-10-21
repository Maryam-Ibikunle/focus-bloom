const time = document.getElementById('time')
const start = document.getElementById('reset')
const reset = document.getElementById('reset')
let timeLeft = 60*25

start.addEventListener('click', startTimer)
function startTimer(){
    timeLeft--
    let minute = timeLeft/60
    let second = timeLeft%60
    const count = setInterval(() => {
        time.innerText = `${String(minute).padStart(2,"0")}:${String(second).padStart(2,"0")}`
    if (timeLeft == 0) clearInterval(count) 
    }, 1000);
}