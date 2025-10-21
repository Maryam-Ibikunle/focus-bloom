const time = document.getElementById('time')
const start = document.getElementById('start')
const reset = document.getElementById('reset')
let timeLeft = 1500

start.addEventListener('click', startTimer)
function startTimer(){
    const count = setInterval(() => {
        timeLeft--
        console.log(timeLeft)
        let minute = Math.floor(timeLeft/60)
        let second = timeLeft%60
        time.innerText = `${String(minute).padStart(2,"0")}:${String(second).padStart(2,"0")}`
    if (timeLeft === 0) clearInterval(count) 
    }, 1000);
}