const storyLines = [
  "This will...",
  "be some...",
  "text displayed..."
];

const storyLines2 = ["Narrator: Hello there, Detective! It seems that you have a very special case to solve at the Royal Museum of Oddities.",
  "During the night, the place was burgled and the Golden Rubber Duck was stolen. But this is not your average duck, you see. Legend has it that the possessor of the Golden Rubber Duck will get his or her wish granted.",
  "The museum has offered a large sum of money to anyone who finds it. And you are the one to look for the duck. You have to find it before the thief does, or else the duck will be lost forever.",
  "The thief is very clever and has left a trail of clues for you to follow. You have to solve the puzzles and find the duck before it's too late.",
  "Good luck, Detective!"
];

const storyLines3 = ["Detective: Yet another case, yet another mystery. How hard could it be to find a rubber duck?" 

];

// Scene 2 starts here , alert at index 1 , 2, and 3  that eveidence was found
const storyLines4 = [
"Narrator: ", "", "You come to the musem and start investigating the room where the duck was stolen.",
"Narrator: ", "", "The glass display case is broken. The muddy footprints are visible by the window, there is a mysterious purple feather and a note.",
"Detective: ", "", "Hmm... it seems that somebody was not very cautious.",
"Detective: ", "", "Let me see... 'Meet at the old hideout at midnight. Bring the duck.' This makes our task easier!"
];

const storyLines5 = [
  "Narrator: ", "", "Following the footprints and examining the note, you find an abandoned hideout. There are two suspicious thieves quarreling about the Golden Duck inside.",
  "Thief 1: ", "", "I told you we should have hid it somewhere else!",
  "Thief 2: ", "", "Don't worry! Nobody knows we're here!",
  "Detective: ", "", "Well, I know that you're here!",
  "Narrator: ", "", "At last, you got the thieves and the Golden Duck. What will you do?",
  "Detective: ", "", "I can choose one of the three options. I can either arrest the thieves, let them go, or... I might want to take the duck home."
];
 // arrest the thieves
 const storyLines6 = [
  "Detective: ", "", "You two are under arrest now! Give me the duck back!",
  "Thief 1: ", "", "WHAT? How did you find us?!",
   "Thief 2: ", "", "You can't do this! We were just having a little fun!",
  "Detective: ", "", "You two are going to jail for a long time. The duck is safe now.",
  "Narrator: ", "", "The thieves are arrested and the Golden Duck is returned to the museum. You have solved the case, Detective!"
];
 // let the thieves go
const storyLines7 = [
  "Detective: ", "", "I will let you go this time, but you better not steal again!",
  "Thief 1: ", "", "Thank you, Detective! We promise we won't steal again!",
  "Thief 2: ", "", "We are very sorry for what we did. We will make it up to you!",
  "Narrator: ", "", "The thieves are let go, but the Golden Duck is returned to the museum. You have solved the case, Detective!"
];
 // steal the duck for yourself
const storyLines8 = [
  "Detective: ", "", "I will take the duck home with me. I deserve it for solving the case!",
  "Detective: ", "", "I will keep it for myself and leave the city. Should I go say goodbye to my loved ones or leave immediately?"
];
 // goodbye to loved ones
const storyLines9 = [
  "Detective: ", "", "I will say goodbye to my loved ones before I leave the city.",
  "Narrator: ", "", "You say goodbye to your loved ones and leave the city, but you are caught by the police outside of your loved ones' house. You are arrested for stealing the Golden Duck and are sent to jail. The case is closed, Detective!" 
];
// leave immediately
const storyLines10 = [
  "Detective: ", "", "I will leave immediately and not say goodbye to my loved ones.",
  "Narrator: ", "", "You leave the city immediately, go to the airport, and board a plane to a new city. You are never caught by the police and live happily ever after with the Golden Duck. The case is closed, Detective!"
];
// storyLines11 is for the ending of the game, where the player can choose to play again or exit the game
const storyLines11 = [
  "Thanks for playing! Would you like to play again or exit the game?"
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
function Dialogue2() {
  let i = 0;
  if (i < storyLines2.length) {
    textElement.textContent = storyLines2[i];
    nextButton.textContent =
      i === storyLines2.length - 1 ? "Next" : "Next";
  }

;
}

// all game dialogues
function dialogue2() { 
  textElement.textContent = storyLines2[currentIndex];
  nextButton.textContent =
    currentIndex === storyLines2.length - 1 ? "Next" : "Next";
}
function dialogue3() {
  let currentIndex = 0; 
  textElement.textContent = storyLines3[currentIndex];
  nextButton.textContent =
    currentIndex === storyLines3.length - 1 ? "Next" : "Next";
}
function dialogue4() {
  let currentIndex = 0;
  textElement.textContent = storyLines4[currentIndex];
  nextButton.textContent =
    currentIndex === storyLines4.length - 1 ? "Next" : "Next";
}
function dialogue5() {
  let currentIndex = 0;
  textElement.textContent = storyLines5[currentIndex];
  nextButton.textContent =
    currentIndex === storyLines5.length - 1 ? "Next" : "Next";
}
function dialogue6() {
  let currentIndex = 0;
  textElement.textContent = storyLines6[currentIndex];
  nextButton.textContent =
    currentIndex === storyLines6.length - 1 ? "Next" : "Next";
}
function dialogue7() {
  let currentIndex = 0;
  textElement.textContent = storyLines7[currentIndex];
  nextButton.textContent =
    currentIndex === storyLines7.length - 1 ? "Next" : "Next";
}
function dialogue8() {
  let currentIndex = 0;
  textElement.textContent = storyLines8[currentIndex];
  nextButton.textContent =
    currentIndex === storyLines8.length - 1 ? "Next" : "Next";
}
function dialogue9() {
  let currentIndex = 0;
  textElement.textContent = storyLines9[currentIndex];
  nextButton.textContent =
    currentIndex === storyLines9.length - 1 ? "Next" : "Next";
}
function dialogue10() {
  let currentIndex = 0;
  textElement.textContent = storyLines10[currentIndex];
  nextButton.textContent =
    currentIndex === storyLines10.length - 1 ? "Next" : "Next";
}
function dialogue11() {
  let currentIndex = 0;
  textElement.textContent = storyLines11[currentIndex];
  nextButton.textContent =
    currentIndex === storyLines11.length - 1 ? "Play Again" : "Exit";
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

function continueStory() {
  currentIndex += 1;

}

// Click the button (or the box itself) to progress through the story flines
nextButton.addEventListener("click", (event) => {
  event.stopPropagation(); // Prevents double-firing if box also has a click listener
  continueStory();
});


nextButton.addEventListener("click", continueStory);



// Press Enter to advance while the backstory box is active
document.addEventListener("keydown", (event) => {
  if (boxElement.classList.contains("hidden")) return;

  if (event.key === "Enter") {
    event.preventDefault();
    continueStory();
  }
});

// Show the first line immediately
Dialogue2();