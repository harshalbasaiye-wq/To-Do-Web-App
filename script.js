
const quizData = [
{
question: "What does HTML stand for?",
a: "Hyper Text Markup Language",
b: "High Transfer Machine Language",
c: "Hyperlinks Text Mark Language",
d: "None of these",
correct: "a"
},

{
question: "Which language is used for styling web pages?",
a: "HTML",
b: "CSS",
c: "Java",
d: "Python",
correct: "b"
},

{
question: "Which is not a programming language?",
a: "Python",
b: "Java",
c: "HTML",
d: "C++",
correct: "c"
},

{
question: "Inside which HTML element do we put JavaScript?",
a: "<script>",
b: "<js>",
c: "<javascript>",
d: "<code>",
correct: "a"
}
]

const question = document.getElementById("question")
const a_text = document.getElementById("a_text")
const b_text = document.getElementById("b_text")
const c_text = document.getElementById("c_text")
const d_text = document.getElementById("d_text")
const submit = document.getElementById("submit")
const answers = document.querySelectorAll(".answer")

let currentQuiz = 0
let score = 0

loadQuiz()

function loadQuiz(){

deselectAnswers()

const currentQuizData = quizData[currentQuiz]

question.innerText = currentQuizData.question
a_text.innerText = currentQuizData.a
b_text.innerText = currentQuizData.b
c_text.innerText = currentQuizData.c
d_text.innerText = currentQuizData.d

}

function deselectAnswers(){
answers.forEach(answer => answer.checked = false)
}

function getSelectedAnswer(){

let answer

answers.forEach((answerEl)=>{
if(answerEl.checked){
answer = answerEl.id
}
})

return answer
}

submit.addEventListener("click",()=>{

const answer = getSelectedAnswer()

if(answer){

if(answer === quizData[currentQuiz].correct){
score++
}

currentQuiz++

if(currentQuiz < quizData.length){
loadQuiz()
}

else{

document.getElementById("quiz").innerHTML =
`
<h2>Your Score: ${score}/${quizData.length}</h2>
<button onclick="location.reload()">Play Again</button>
`

}

}

})