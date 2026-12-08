const quiz = document.getElementById("christmasQuiz");

quiz.addEventListener("submit", function(event) {
    event.preventDefault();

    const answers = {
        q1: "b",
        q2: "c",
        q3: "a",
        q4: "b",
        q5: "c"
    };

    let score = 0;

    for (let question in answers) {
        const selected = quiz.querySelector(
            'input[name="' + question + '"]:checked'
        );

        if (selected && selected.value === answers[question]) {
            score++;
        }
    }

    const result = document.getElementById("quizResult");

    let message = "";

    if (score === 5) {
        message = "Perfect score! You're a Christmas expert! 🏆";
    } else if (score >= 3) {
        message = "Well done! You know your Christmas facts! 🎅";
    } else {
        message = "Good try! Have another go! 🎄";
    }

    result.innerHTML =
        "<h2>Your Score: " + score + "/5</h2>" +
        "<p>" + message + "</p>";

    result.scrollIntoView({ behavior: "smooth" });
});
