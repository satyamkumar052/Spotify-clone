const progress = document.querySelector(".progress-bar");
const currentTime = document.querySelector(".current-time");

function showPosition() {
    const seconds = progress.valueAsNumber;
    progress.style.setProperty("--played", `${100 * seconds / progress.max}%`);
    const minutes = Math.floor(seconds / 60);
    const remainder = String(seconds % 60).padStart(2, "0");
    currentTime.textContent = `${minutes}:${remainder}`;
    progress.setAttribute("aria-valuetext", `${minutes} min ${seconds % 60} sec`);
}

progress.addEventListener("input", showPosition);
showPosition();
