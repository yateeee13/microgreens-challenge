
const questions = [
    {
        question: "During seed germination, which process directly provides energy for early embryo growth?",
        options: [
            "Mineral absorption through cotyledons",
            "Mobilisation and respiration of stored seed reserves",
            "Chlorophyll synthesis in mature leaves",
            "Carbon dioxide absorption through roots"
        ],
        answer: 1
    },
    {
        question: "Microgreens develop elongated, pale stems despite adequate watering. What is the most likely cause?",
        options: [
            "Excessive light intensity",
            "Insufficient light exposure",
            "Excessive root aeration",
            "Low seed density"
        ],
        answer: 1
    },
    {
        question: "Why can excessive sowing density negatively affect microgreen production?",
        options: [
            "It prevents all seeds from absorbing water",
            "It increases competition and restricts airflow",
            "It permanently stops photosynthesis",
            "It causes all seedlings to develop deeper roots"
        ],
        answer: 1
    },
    {
        question: "Which statement correctly describes cotyledons and true leaves?",
        options: [
            "Cotyledons develop from the root",
            "Cotyledons are embryonic seed leaves, while true leaves develop later",
            "True leaves always emerge before cotyledons",
            "Cotyledons are reproductive structures"
        ],
        answer: 1
    },
    {
        question: "Which conditions most strongly favour damping-off disease?",
        options: [
            "Poor sanitation, excessive moisture and limited airflow",
            "Moderate moisture and clean trays",
            "Appropriate spacing and controlled irrigation",
            "Adequate drainage and hygienic handling"
        ],
        answer: 0
    },
    {
        question: "Why is harvesting microgreens with clean scissors important?",
        options: [
            "It increases genetic diversity",
            "It reduces the possibility of introducing harmful microorganisms",
            "It increases seed germination",
            "It converts carbohydrates into proteins"
        ],
        answer: 1
    },
    {
        question: "Why can different microgreen species have different nutritional profiles?",
        options: [
            "All species absorb identical nutrients",
            "Nutrient composition depends partly on species and growing conditions",
            "Nutrients depend only on tray colour",
            "All microgreens contain identical vitamin concentrations"
        ],
        answer: 1
    },
    {
        question: "What is a likely consequence of prolonged waterlogging in a growing medium?",
        options: [
            "Increased oxygen around roots",
            "Reduced oxygen availability for root respiration",
            "Increased photosynthetic efficiency",
            "Complete prevention of fungal growth"
        ],
        answer: 1
    },
    {
        question: "Why should harvested microgreens be cooled promptly when intended for storage?",
        options: [
            "To encourage rapid growth",
            "To slow deterioration and help maintain quality",
            "To increase atmospheric water absorption",
            "To trigger seed production"
        ],
        answer: 1
    },
    {
        question: "A researcher compares two growing media for radish microgreens. Which design is most reliable?",
        options: [
            "Use different seed varieties and light conditions",
            "Keep conditions the same and change only the growing medium",
            "Use different watering schedules",
            "Change several conditions simultaneously"
        ],
        answer: 1
    }
];

let currentQuestion = 0;
let score = 0;
let selectedAnswer = null;
let userAnswers = [];
let seconds = 0;
let timerInterval;

const welcomeScreen = document.getElementById("welcomeScreen");
const quizScreen = document.getElementById("quizScreen");
const resultScreen = document.getElementById("resultScreen");

document.getElementById("startBtn").addEventListener("click", startQuiz);
document.getElementById("nextBtn").addEventListener("click", nextQuestion);
document.getElementById("restartBtn").addEventListener("click", startQuiz);

function startQuiz() {
    currentQuestion = 0;
    score = 0;
    selectedAnswer = null;
    userAnswers = [];
    seconds = 0;

    welcomeScreen.classList.add("hidden");
    resultScreen.classList.add("hidden");
    quizScreen.classList.remove("hidden");

    clearInterval(timerInterval);
    updateTimer();

    timerInterval = setInterval(() => {
        seconds++;
        updateTimer();
    }, 1000);

    showQuestion();
}

function updateTimer() {
    const mins = String(Math.floor(seconds / 60)).padStart(2, "0");
    const secs = String(seconds % 60).padStart(2, "0");
    document.getElementById("timer").textContent = `${mins}:${secs}`;
}

function showQuestion() {
    selectedAnswer = null;

    const q = questions[currentQuestion];

    document.getElementById("questionNumber").textContent =
        `QUESTION ${currentQuestion + 1} OF ${questions.length}`;

    document.getElementById("questionText").textContent = q.question;

    document.getElementById("progressBar").style.width =
        `${((currentQuestion + 1) / questions.length) * 100}%`;

    const container = document.getElementById("optionsContainer");
    container.innerHTML = "";

    q.options.forEach((option, index) => {
        const div = document.createElement("div");
        div.className = "option";

        const text = document.createElement("span");
        text.textContent = `${String.fromCharCode(65 + index)}. ${option}`;

        const tick = document.createElement("span");
        tick.className = "tick";

        div.appendChild(text);
        div.appendChild(tick);

        div.addEventListener("click", () => {
            selectedAnswer = index;

            document.querySelectorAll(".option").forEach(el => {
                el.classList.remove("selected");
                el.querySelector(".tick").textContent = "";
            });

            div.classList.add("selected");
            tick.textContent = "✓";

            document.getElementById("nextBtn").disabled = false;
        });

        container.appendChild(div);
    });

    document.getElementById("nextBtn").disabled = true;

    document.getElementById("nextBtn").textContent =
        currentQuestion === questions.length - 1
            ? "Finish Quiz ✓"
            : "Next Question →";
}

function nextQuestion() {
    if (selectedAnswer === null) return;

    userAnswers.push(selectedAnswer);

    if (selectedAnswer === questions[currentQuestion].answer) {
        score++;
    }

    currentQuestion++;

    if (currentQuestion < questions.length) {
        showQuestion();
    } else {
        showResults();
    }
}

function showResults() {
    clearInterval(timerInterval);

    quizScreen.classList.add("hidden");
    resultScreen.classList.remove("hidden");

    const accuracy = Math.round((score / questions.length) * 100);

    document.getElementById("score").textContent =
        `${score}/${questions.length}`;

    document.getElementById("accuracy").textContent = `${accuracy}%`;

    updateTimer();
    document.getElementById("finalTime").textContent =
        document.getElementById("timer").textContent;

    const review = document.getElementById("reviewContainer");
    review.innerHTML = "";

    questions.forEach((q, index) => {
        if (userAnswers[index] !== q.answer) {
            const item = document.createElement("div");
            item.className = "review-item";

            item.innerHTML = `
                <strong>Q${index + 1}. ${q.question}</strong><br>
                <span class="wrong">Your answer: ${q.options[userAnswers[index]]}</span><br>
                <span class="correct">Correct answer: ${q.options[q.answer]}</span>
            `;

            review.appendChild(item);
        }
    });

    if (score === questions.length) {
        review.innerHTML = "<p class='correct'>Excellent! You answered every question correctly.</p>";
    } else if (score === 0) {
        review.innerHTML = "<p>Keep learning and try again!</p>";
    }
}

