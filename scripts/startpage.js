// This was formerly startpage.js

document.addEventListener("DOMContentLoaded", () => {
    const startScreen = document.getElementById("start-screen");
    const storyScreen = document.getElementById("story-screen");
    const newGameButton = document.getElementById("newGameButton");
    







// Adding event listener to New Game button

newGameButton?.addEventListener("click", () => {
        startScreen?.classList.add("hidden");
        storyScreen?.classList.remove("hidden");
    });
});
