// This was formerly story.js

document.addEventListener("DOMContentLoaded", () => {
    const storyScreen = document.getElementById("story-screen");
    const crimeSceneScreen = document.getElementById("crime-scene-screen");


// Background story

const storyLines = [
  "Narrator: Hello there, Detective! It seems that you have a very special case to solve at the Royal Museum of Oddities.",
  "During the night, the place was burgled and the Golden Rubber Duck was stolen. But this is not your average duck, you see. Legend has it that the possessor of the Golden Rubber Duck will get his or her wish granted.",
  "The museum has offered a large sum of money to anyone who finds it. And you are the one to look for the duck. You have to find it before the thief does, or else the duck will be lost forever.",
  "The thief is very clever and has left a trail of clues for you to follow. You have to solve the puzzles and find the duck before it's too late.",
  "Good luck, Detective!",
  "Detective: Yet another case, yet another mystery. How hard could it be to find a rubber duck?",
  "Narrator: You come to the musem and start investigating the room where the duck was stolen.",
  "Narrator: The glass display case is broken. The muddy footprints are visible by the window, there is a mysterious purple feather and a note.",
  "Detective: Hmm... it seems that somebody was not very cautious.",

];


const boxElement = document.getElementById("story-box");
const textElement = document.getElementById("story-text");
const nextButton = document.getElementById("next-button");

let currentIndex = 0;

function displayLine() {
  if (!textElement || !nextButton) return;
          textElement.textContent = storyLines[currentIndex];
          nextButton.textContent =
              currentIndex === storyLines.length - 1 ? "Begin Adventure" : "Next";
    }

function showCrimeScene() {
        storyScreen?.classList.add("hidden");
        crimeSceneScreen?.classList.remove("hidden");
    }


// Moves to the next line and starts the game at the end
function continueStory() {
  currentIndex += 1;

  if (currentIndex < storyLines.length) {
    displayLine();
  } else {
    boxElement.classList.add("hidden");
    showCrimeScene();
  }
}


// Click the button (or the box itself) to progress through the story flines
nextButton.addEventListener("click", (event) => {
  event.stopPropagation(); // Prevents double-firing if box also has a click listener
  continueStory();
});

boxElement.addEventListener("click", continueStory);


// Press Enter to advance while the backstory box is active
document.addEventListener("keydown", (event) => {
  if (!storyScreen || storyScreen.classList.contains("hidden")) return;

  if (event.key === "Enter") {
    event.preventDefault();
    continueStory();
  }
});

// Show the first line immediately
displayLine();

// Find the clue - we can change this to some other clue

// This is the clue object
const tornPaper = {

	id: "clue",
	name: "Torn Piece of Paper",
	description:'A torn piece of paper. Written on it are the words "Quack-Quack!"',
	collected: false
};

// Update Clue Inventory -- should update when the player selects or "grabs" the clue

const clueInventory = []

// Pick up the clue -- also displays contents

function pickUpClue() {
  if (!tornPaper.collected) {
    tornPaper.collected = true;
    clueInventory.push(tornPaper);

    const clueDisplay = document.getElementById("clue-display");
    if (clueDisplay){
        clueDisplay.innerHTML = `
          <p><strong>Clue Collected:</strong> ${tornPaper.name}</p>
          <p>${tornPaper.description}</p>
    `;
    }
  }
}


// Connect pick up clue button w/ choice from prompt

const clueButton = document.getElementById("findClueButton");

clueButton?.addEventListener("click", () => {
  pickUpClue();
  clueButton.disabled = true; // Prevents clicking again after pickup
  showDecision();
});


// Display choices

function showDecision() {
  const decisionArea = document.getElementById("decision-area");
  if (!decisionArea) return;
  
  decisionArea.innerHTML = `
    <h2>What will you do???</h2>
    <button id="arrestButton">Arrest the Thieves</button>
    <button id="mercyButton">Let the Thieves Go</button>
    <button id="stealButton">Steal It for Yourself</button>
  `;

  document.getElementById("arrestButton").addEventListener("click", arrestThieves);
  document.getElementById("mercyButton").addEventListener("click", letThievesGo);
  document.getElementById("stealButton").addEventListener("click", stealIt);
}

// Option 1 - Arrest the Theives

function arrestThieves() {
  document.body.innerHTML = `
    <div class="start-screen">
      <h1>Justice Prevails</h1>
      <p>
        The clue led you directly to the culprits. You solved the mystery!
        The thieves were arrested and the Magical Rubber Duck was returned to the museum.dialog
      </p>
      <button onclick="location.reload()">Play Again</button>
    </div>
  `;
}

// Option 2 - Let the Theives Go

function letThievesGo() {
  document.body.innerHTML = `
    <div class="start-screen">
      <h1>Showing Mercy</h1>
      <p>
        The thieves claimed they stole the duck to save their struggling families.
        You let them go! The duck was never seen again!
      </p>
      <button onclick="location.reload()">Play Again</button>
    </div>
  `;
}


// Option 3 - Steal the Duck yourself

function stealIt() {
  document.body.innerHTML = `
    <div class="start-screen">
      <h1>New Owner</h1>
      <p>
        You've decided the Magical Rubber Duck should belong to you! Thief!
        We know your dirty secret...
      </p>
      <button onclick="location.reload()">Play Again</button>
    </div>
  `;
}

});