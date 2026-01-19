let timer;
let ms = 0, sec = 0, min = 0, hr = 0;
let running = false;

function updateDisplay() {
    document.getElementById("time").innerText =`${pad(hr)}:${pad(min)}:${pad(sec)}`;
    document.getElementById("ms").innerText =`.${ms.toString().padStart(3, '0')}`;
}

function pad(num) {
    return num < 10 ? "0" + num : num;
}

function start() {
    if (!running) {
        running = true;
        timer = setInterval(() => {
            ms += 10;
            if (ms === 1000) {
                ms = 0;
                sec++;
            }
            if (sec === 60) {
                sec = 0;
                min++;
            }
            if (min === 60) {
                min = 0;
                hr++;
            }
            updateDisplay();
        }, 10);
    }
}

function pause() {
    clearInterval(timer);
    running = false;
}

function reset() {
    clearInterval(timer);
    running = false;
    ms = sec = min = hr = 0;
    updateDisplay();
    document.getElementById("lapList").innerHTML = "";
}

function lap() {
    if (running) {
        const li = document.createElement("li");
        li.innerText = `${document.getElementById("time").innerText}${document.getElementById("ms").innerText}`;
        document.getElementById("lapList").appendChild(li);
    }
}
