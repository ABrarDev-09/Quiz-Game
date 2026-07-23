const startScreen = document.getElementById('startScreen')
const quizScreen = document.getElementById('quizScreen')
const resultScreen = document.getElementById('resultScreen')
const selectQuantity = document.getElementById('selectQuantity')
const selectCategory = document.getElementById('selectCategory')
const errorToast = document.getElementById('toast');
const erroMsg = document.getElementById('error-msg')

let quizQuantity = 0
let quizCategory = ""

selectQuantity.addEventListener("change", (event) => {
    quizQuantity = parseInt(event.target.value)
})

selectCategory.addEventListener("change", (event) => {
    quizCategory = event.target.value
})

let toastTimeout;

// Start Quiz Function
function startQuiz() {
    if (quizQuantity === 0 || quizCategory === "") {
        erroMsg.textContent = "Please choose both the quiz quantity and category before starting."
       
        errorToast.classList.remove('hidden')
        errorToast.classList.remove('show')
        void errorToast.offsetWidth
        errorToast.classList.add('show')
        
        clearTimeout(toastTimeout)
        toastTimeout = setTimeout(() =>{
            errorToast.classList.add('hidden')
            errorToast.classList.remove('show')
        }, 3000)
    }
    else {
        startScreen.style.display = "none"
        quizScreen.classList.remove('hidden')
    }
}