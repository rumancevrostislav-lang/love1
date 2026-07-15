const questions = [
{
question:"Какой рост тебе нравится?",
answers:[
"Ниже меня",
"Моего роста",
"Выше меня",
"Очень высокий"
]
},
{
question:"Какой цвет волос нравится больше?",
answers:[
"Светлые",
"Темные",
"Русые",
"Неважно"
]
},
{
question:"Какие глаза самые красивые?",
answers:[
"Карие",
"Голубые",
"Зеленые",
"Серые"
]
},
{
question:"Что важнее всего в парне?",
answers:[
"Забота ❤️",
"Юмор",
"Внешность",
"Уверенность"
]
},
{
question:"Какой стиль одежды нравится?",
answers:[
"Классический",
"Повседневный",
"Спортивный",
"Современный"
]
},
{
question:"Любит ли он игры?",
answers:[
"Да",
"Иногда",
"Нет",
"Без разницы"
]
},
{
question:"Парень должен заниматься спортом?",
answers:[
"Да",
"Иногда",
"Не обязательно",
"Мне всё равно"
]
},
{
question:"Любит путешествовать?",
answers:[
"Очень",
"Иногда",
"Редко",
"Не любит"
]
},
{
question:"Что заставляет улыбнуться сильнее всего?",
answers:[
"Добрые поступки",
"Красивые глаза",
"Улыбка",
"Когда он рядом ❤️"
]
}
];

let currentQuestion = 0;

const startScreen=document.getElementById("start-screen");
const quizScreen=document.getElementById("quiz-screen");
const resultScreen=document.getElementById("result-screen");

const startBtn=document.getElementById("startBtn");
const restartBtn=document.getElementById("restartBtn");

const question=document.getElementById("question");
const answers=document.getElementById("answers");
const progress=document.getElementById("progressBar");
const counter=document.getElementById("currentQuestion");

startBtn.onclick=()=>{

startScreen.classList.remove("active");
quizScreen.classList.add("active");

showQuestion();

};

function showQuestion(){

question.innerText=questions[currentQuestion].question;

counter.innerText=currentQuestion+1;

progress.style.width=((currentQuestion)/questions.length)*100+"%";

answers.innerHTML="";

questions[currentQuestion].answers.forEach(answer=>{

const btn=document.createElement("button");

btn.className="answer-btn";

btn.innerText=answer;

btn.onclick=nextQuestion;

answers.appendChild(btn);

});

}

function nextQuestion(){

heartAnimation();

currentQuestion++;

if(currentQuestion>=questions.length){

showResult();

}else{

showQuestion();

}

}

function showResult(){

quizScreen.classList.remove("active");

resultScreen.classList.add("active");

progress.style.width="100%";

confetti();

}

restartBtn.onclick=()=>{

currentQuestion=0;

resultScreen.classList.remove("active");

startScreen.classList.add("active");

};

function heartAnimation(){

const heart=document.createElement("div");

heart.innerHTML="❤️";

heart.style.position="fixed";

heart.style.left=Math.random()*window.innerWidth+"px";

heart.style.top=(window.innerHeight-120)+"px";

heart.style.fontSize="30px";

heart.style.pointerEvents="none";

heart.style.transition="2s";

document.body.appendChild(heart);

setTimeout(()=>{

heart.style.transform="translateY(-500px) scale(1.8)";

heart.style.opacity="0";

},50);

setTimeout(()=>heart.remove(),2200);

}

function confetti(){

const container=document.getElementById("confetti-container");

container.innerHTML="";

for(let i=0;i<180;i++){

const c=document.createElement("div");

c.className="confetti";

c.style.left=Math.random()*100+"vw";

c.style.animationDelay=Math.random()*2+"s";

c.style.background=`hsl(${Math.random()*360},90%,70%)`;

c.style.transform=`rotate(${Math.random()*360}deg)`;

container.appendChild(c);

}

}