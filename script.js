
// DAY 6 - CHRISTMAS QUIZ

const quiz = document.getElementById("christmasQuiz");

if (quiz) {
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
}


// DAY 7 - SANTA'S GIFT FINDER

function findGifts() {

    const category = document.getElementById("giftCategory").value;
    const results = document.getElementById("giftResults");

    const giftIdeas = {

        football: [
            "A brand-new football ⚽",
            "Football boots 👟",
            "A football shirt 👕",
            "Shin pads",
            "A football training kit"
        ],

        technology: [
            "Wireless headphones 🎧",
            "A new tablet",
            "A smartwatch ⌚",
            "A Bluetooth speaker 🔊",
            "A phone case"
        ],

        gaming: [
            "A new gaming controller 🎮",
            "A gaming headset",
            "A new video game",
            "Gaming keyboard",
            "Gaming mouse"
        ],

        fashion: [
            "A new hoodie",
            "A pair of trainers 👟",
            "A winter jacket",
            "A stylish backpack",
            "A new cap 🧢"
        ],

        creative: [
            "A drawing set 🎨",
            "A digital art tablet",
            "A photography camera 📸",
            "A sketchbook",
            "A DIY craft kit"
        ]

    };

    if (category === "") {
        results.innerHTML = "<p>Please select a gift category first! 🎁</p>";
        return;
    }

    let output = "<h2>Here are your gift ideas! 🎄</h2>";
    output += "<div class='gift-suggestions'>";

    giftIdeas[category].forEach(function(gift) {
        output += "<div class='suggestion-card'>" + gift + "</div>";
    });

    output += "</div>";

    results.innerHTML = output;

    results.scrollIntoView({ behavior: "smooth" });
}

// DAY 8 - THE SECRET CHRISTMAS MESSAGE

const encodeButton = document.getElementById("encodeButton");

if (encodeButton) {

    const secretInput = document.getElementById("secretInput");
    const encodedOutput = document.getElementById("encodedOutput");
    const decodeButton = document.getElementById("decodeButton");
    const decodeOutput = document.getElementById("decodeOutput");

    let encodedMessage = "";

    // Reverse the message to encode it
    encodeButton.addEventListener("click", function() {

        const message = secretInput.value;

        if (message.trim() === "") {
            encodedOutput.textContent = "Please enter a message first!";
            decodeOutput.textContent = "";
            return;
        }

        encodedMessage = Array.from(message).reverse().join("");

        encodedOutput.textContent = encodedMessage;
        decodeOutput.textContent = "";
    });

    // Reverse it again to decode the message
    decodeButton.addEventListener("click", function() {

        if (encodedMessage === "") {
            decodeOutput.textContent = "Please encode a message first!";
            return;
        }

        decodeOutput.textContent =
            "Original Message: " + Array.from(encodedMessage).reverse().join("");
    });

}
