
  function checkAnswer() {
    // 1) Identify the correct answer
    const correctAnswer = "4";

    // 2) Retrieve the user's answer
    const selected = document.querySelector('input[name="quiz"]:checked');
    const feedback = document.getElementById('feedback');

    // optional guard if nothing selected
    if (!selected) {
      feedback.textContent = 'Please select an answer first.';
      return;
    }

    const userAnswer = selected.value;

    // 3) Compare and display feedback
    if (userAnswer === correctAnswer) {
      feedback.textContent = 'Correct! Well done.';
    } else {
      feedback.textContent = "That's incorrect. Try again!";
    }
  }

  // 4) Event listener on the button (note: no parentheses)
  document.getElementById('submit-answer').addEventListener('click', checkAnswer);