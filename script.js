const days = document.getElementById('days');
const hours = document.getElementById('hours');
const mins = document.getElementById('mins');
const secs = document.getElementById('secs');

const updatecountdown = (deadline) => {
    const currenttime = new Date();
    const timedifference = deadline - currenttime; // yaha time millisecond me hai

    let calsecs = Math.floor(timedifference / 1000) % 60;
    let calmins = Math.floor(timedifference / 1000 / 60) % 60;
    let calhours = Math.floor(timedifference / 1000 / 60 / 60) % 24;
    let caldays = Math.floor(timedifference / 1000 / 60 / 60 / 24);

    const formattime = (time) => {
        return time < 10 ? `0${time}` : time;
    }

    days.textContent = formattime(caldays);
    hours.textContent = formattime(calhours);
    mins.textContent = formattime(calmins);
    secs.textContent = formattime(calsecs);
 
}

const countdown = (targetdate) => {
    setInterval(() => updatecountdown(targetdate), 1000);
}

const targetdate = new Date("august 8 2025 07:00");
countdown(targetdate);