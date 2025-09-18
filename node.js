
    let secretNumber, attemptsLeft, maxRange;

function setLevel(level) {
  if(level === 'easy'){ maxRange = 10; attemptsLeft = 5; }
  if(level === 'medium'){ maxRange = 50; attemptsLeft = 6; }
  if(level === 'hard'){ maxRange = 100; attemptsLeft = 7; }
  
  secretNumber = Math.floor(Math.random() * maxRange) + 1;
  document.getElementById("rangeText").textContent = `Guess a number between 1 and ${maxRange}`;
  document.getElementById("guess").disabled = false;
  document.getElementById("guessBtn").disabled = false;
  document.getElementById("message").textContent = "";
  document.getElementById("attempts").textContent = `Attempts left: ${attemptsLeft}`;
}

function checkGuess() {
  let guess = parseInt(document.getElementById("guess").value);
  if(isNaN(guess)) return;

  attemptsLeft--;
  if(guess === secretNumber){
    document.getElementById("message").textContent = "🎉 Correct! You won!";
    document.getElementById("guessBtn").disabled = true;
  } else if(attemptsLeft <= 0){
    document.getElementById("message").textContent = `😢 Game Over! The number was ${secretNumber}`;
    document.getElementById("guessBtn").disabled = true;
  } else if(guess < secretNumber){
    document.getElementById("message").textContent = "Too Low! Try again.";
  } else {
    document.getElementById("message").textContent = "Too High! Try again.";
  }
  document.getElementById("attempts").textContent = `Attempts left: ${attemptsLeft}`;
  document.getElementById("guess").value = "";
}










