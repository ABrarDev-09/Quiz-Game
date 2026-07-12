const startScreen = document.getElementById('startScreen')
const quizScreen = document.getElementById('quizScreen')
const resultScreen = document.getElementById('resultScreen')
const startCta = document.getElementById('startCta')

// Start Quiz Function
function startQuiz(){
    startScreen.style.display = "none"
    quizScreen.style.display = "flex"
}