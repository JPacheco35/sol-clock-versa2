import clock from "clock";
import * as document from "document";

clock.granularity = "seconds";

const timeLabel = document.getElementById("myLabel");
const solLabel = document.getElementById("solLabel");

function zeroPad(i) {
    return i < 10 ? `0${i}` : `${i}`;
}

function getMarsTime(date) {
    // Unix time in seconds
    const unixSeconds = date.getTime() / 1000;

    // Julian Date
    const jd = unixSeconds / 86400 + 2440587.5;

    // Terrestrial Time correction (approx)
    // Delta T is roughly 69 seconds around current years.
    // Add 32.184 sec to convert UTC to TT, then convert to days.
    const tt = jd + (69.184 / 86400);

    // Mars Sol Date
    const msd = (tt - 2405522.0028779) / 1.0274912517;

    // Martian Coordinated Time
    let mtc = (24 * msd) % 24;
    if (mtc < 0) {
        mtc += 24;
    }

    const hours = Math.floor(mtc);
    const minutesFloat = (mtc - hours) * 60;
    const minutes = Math.floor(minutesFloat);
    const seconds = Math.floor((minutesFloat - minutes) * 60);

    return {
        hours,
        minutes,
        seconds,
        sol: Math.floor(msd)
    };
}

clock.ontick = evt => {
    const mars = getMarsTime(evt.date);

    timeLabel.text =
        `${zeroPad(mars.hours)}:${zeroPad(mars.minutes)}:${zeroPad(mars.seconds)}`;

    solLabel.text = `SOL ${mars.sol}`;
};