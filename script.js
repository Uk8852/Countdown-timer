const days = document.getElementById('days');
const hours = document.getElementById('hours');
const mins = document.getElementById('mins');
const secs = document.getElementById('secs');
const setInput = document.getElementById('setMinutes');
const setBtn = document.getElementById('setBtn');
const resetBtn = document.getElementById('resetBtn');

const updatecountdown = (deadline) => {
    const currenttime = new Date();
    const timedifference = deadline - currenttime; // yaha time millisecond me hai

    const formattime = (time) => {
        return time < 10 ? `0${time}` : time;
    }

    if (timedifference <= 0) {
        days.textContent = '00';
        hours.textContent = '00';
        mins.textContent = '00';
        secs.textContent = '00';
        return;
    }

    let calsecs = Math.floor(timedifference / 1000) % 60;
    let calmins = Math.floor(timedifference / 1000 / 60) % 60;
    let calhours = Math.floor(timedifference / 1000 / 60 / 60) % 24;
    let caldays = Math.floor(timedifference / 1000 / 60 / 60 / 24);

    days.textContent = formattime(caldays);
    hours.textContent = formattime(calhours);
    mins.textContent = formattime(calmins);
    secs.textContent = formattime(calsecs);
}

let timerInterval = null;
const defaultDurationMs = 24 * 60 * 60 * 1000;
let currentDurationMs = defaultDurationMs;
let targetdate = new Date(Date.now() + currentDurationMs);

const startCountdown = (deadline) => {
    if (timerInterval) {
        clearInterval(timerInterval);
    }
    updatecountdown(deadline);
    timerInterval = setInterval(() => updatecountdown(deadline), 1000);
}

const resetCountdown = () => {
    if (timerInterval) {
        clearInterval(timerInterval);
        timerInterval = null;
    }
    days.textContent = '00';
    hours.textContent = '00';
    mins.textContent = '00';
    secs.textContent = '00';
}

const setCountdown = () => {
    const minutes = Number(setInput.value);
    if (!minutes || minutes <= 0) {
        alert('Please enter a positive number of minutes.');
        return;
    }

    currentDurationMs = minutes * 60 * 1000;
    targetdate = new Date(Date.now() + currentDurationMs);
    startCountdown(targetdate);
    setInput.value = '';
}

setBtn.addEventListener('click', setCountdown);
resetBtn.addEventListener('click', resetCountdown);

startCountdown(targetdate);