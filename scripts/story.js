const storyLines = [
  "This will...",
  "be some...",
  "text displayed..."
];


// This will create list the text that the program will iterate through

const boxElement = document.getElementById("story-box");
const textElement = document.getElementById("story-text");
const nextButton = document.getElementById("next-button");

let currentIndex = 0;

function displayLine() {
  textElement.textContent = storyLines[currentIndex];
  nextButton.textContent =
    currentIndex === storyLines.length - 1 ? "Begin Adventure" : "Next";
}

// Moves to the next line and starts the game at the end

function continueStory() {
  currentIndex += 1;

  if (currentIndex < storyLines.length) {
    displayLine();
  } else {
    boxElement.classList.add("hidden");
    startGame();
  }
}


function startGame() {

	window.location.href = "scenes/scene1.html";
}

// Click the button (or the box itself) to progress through the story flines
nextButton.addEventListener("click", (event) => {
  event.stopPropagation(); // Prevents double-firing if box also has a click listener
  continueStory();
});


boxElement.addEventListener("click", continueStory);



// Press Enter to advance while the backstory box is active
document.addEventListener("keydown", (event) => {
  if (boxElement.classList.contains("hidden")) return;

  if (event.key === "Enter") {
    event.preventDefault();
    continueStory();
  }
});

// Show the first line immediately
displayLine();