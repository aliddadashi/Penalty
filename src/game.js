function startGame() {

    document.getElementById("mainMenu").classList.remove("active");

    document.getElementById("game").classList.add("active");

}


function openSettings() {

    document.getElementById("mainMenu").classList.remove("active");

    document.getElementById("settings").classList.add("active");

}


function backMenu() {

    document.querySelectorAll(".screen")
        .forEach(screen => {
            screen.classList.remove("active");
        });

    document.getElementById("mainMenu")
        .classList.add("active");

}


function saveSettings() {

    alert("تنظیمات ذخیره شد");

    backMenu();

}


function pauseGame() {

    alert("بازی متوقف شد");

}


function restartGame() {

    document.querySelectorAll(".screen")
        .forEach(screen => {
            screen.classList.remove("active");
        });

    document.getElementById("game")
        .classList.add("active");

}