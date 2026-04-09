const diceEl = document.getElementById("dice");
const rollbuttonEl = document.getElementById("roll-button");
const rollhistoryEl = document.getElementById("roll-history");
const scoreEl = document.getElementById("total-score");

let historyList = [];

const diceFaces = [
  "&#9856;", //1
  "&#9857;", //2
  "&#9858;", //3
  "&#9859;", //4
  "&#9860;", //5
  "&#9861;", //6
];

function getRollResult() {
  // Calculation
  const rollResult = Math.trunc(Math.random() * 6) + 1;
  return rollResult;
}

function addHistoryItem(result) {
  //Create history item
  const listItem = document.createElement("li");

  listItem.innerHTML = `Roll ${historyList.length}: <span>${diceFaces[result - 1]}</span> `;
  rollhistoryEl.prepend(listItem);
}

rollbuttonEl.addEventListener("click", () => {
  diceEl.classList.add("roll-animation");

  setTimeout(() => {
    //Remove the class so the animation can be triggered again on next click
    diceEl.classList.remove("roll-animation");

    const result = getRollResult();
    historyList.push(result);
    diceEl.innerHTML = diceFaces[result - 1];
    addHistoryItem(result);

    //totalscore
    updateTotalScore();
  }, 1000);
});

function updateTotalScore() {
  //reduce
  const total = historyList.reduce((acc, curr) => {
    return acc + curr;
  }, 0);

  //Update the text on the screen
  scoreEl.textContent = total;
}
