let clickerCount = 0;

const clickerCountElement = document.getElementById("ClickerCount");
const IncreaseClicksButton = document.getElementById("IncreaseClicks");
const DecreaseClicksButton = document.getElementById("DecreaseClicks");
const ResetClicksButton = document.getElementById("ResetClicks");

function updateClickerCount() {
    clickerCountElement.textContent= clickerCount;
}

function IncreaseClicks() {
    clickerCount++;
    document.getElementById("box").style.backgroundColor = "#3cff00ff";
    if (clickerCount === 0) {
        document.getElementById("box").style.backgroundColor = "grey";
    }
    updateClickerCount();

}

function DecreaseClicks() {
    clickerCount--;
    document.getElementById("box").style.backgroundColor = "red";
    if (clickerCount === 0) {
        document.getElementById("box").style.backgroundColor = "#1f1f1fff";
    }
    updateClickerCount();

}
function ResetClicks() {
    clickerCount = 0;
    document.getElementById("box").style.backgroundColor = "Grey";
    updateClickerCount();

}

IncreaseClicksButton.addEventListener("click", IncreaseClicks);
DecreaseClicksButton.addEventListener("click", DecreaseClicks);
ResetClicksButton.addEventListener("click", ResetClicks);

updateClickerCount();  