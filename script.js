let questions = [
  {
    "question": "Wer hat HTML erfunden?",
    "answer_1": "Bill Gates",
    "answer_2": "Steve Jobs",
    "answer_3": "Tim Berners-Lee",
    "answer_4": "Mark Zuckerberg",
    "right_answer": 3
  },
  {
    "question": "Wofür steht die Abkürzung CPU?",
    "answer_1": "Central Process Unit",
    "answer_2": "Central Processing Unit",
    "answer_3": "Computer Personal Unit",
    "answer_4": "Central Performance Utility",
    "right_answer": 2
  },
  {
    "question": "Welche Programmiersprache wird hauptsächlich für Web-Styling verwendet?",
    "answer_1": "HTML",
    "answer_2": "JavaScript",
    "answer_3": "Python",
    "answer_4": "CSS",
    "right_answer": 4
  },
  {
    "question": "Was bedeutet die Abkürzung RAM?",
    "answer_1": "Random Access Memory",
    "answer_2": "Read Access Module",
    "answer_3": "Run Application Memory",
    "answer_4": "Remote Access Memory",
    "right_answer": 1
  },
  {
    "question": "Welches Protokoll wird für sichere Webseiten verwendet?",
    "answer_1": "HTTP",
    "answer_2": "FTP",
    "answer_3": "HTTPS",
    "answer_4": "SMTP",
    "right_answer": 3
  },
  {
    "question": "Welche Datei-Endung hat eine JavaScript-Datei?",
    "answer_1": ".java",
    "answer_2": ".js",
    "answer_3": ".script",
    "answer_4": ".json",
    "right_answer": 2
  },
  {
    "question": "Was ist ein Betriebssystem?",
    "answer_1": "Ein Computer-Spiel",
    "answer_2": "Ein Programm zur Internetnutzung",
    "answer_3": "Software zur Steuerung von Hardware und Programmen",
    "answer_4": "Ein Textverarbeitungsprogramm",
    "right_answer": 3
  },
  {
    "question": "Welche Firma entwickelt das Betriebssystem Windows?",
    "answer_1": "Apple",
    "answer_2": "Google",
    "answer_3": "IBM",
    "answer_4": "Microsoft",
    "right_answer": 4
  },
  {
    "question": "Was ist Git?",
    "answer_1": "Ein Grafikprogramm",
    "answer_2": "Ein Betriebssystem",
    "answer_3": "Ein Versionsverwaltungssystem",
    "answer_4": "Eine Programmiersprache",
    "right_answer": 3
  },
  {
    "question": "Welche Sprache wird häufig für künstliche Intelligenz verwendet?",
    "answer_1": "HTML",
    "answer_2": "Python",
    "answer_3": "CSS",
    "answer_4": "SQL",
    "right_answer": 2
  }  
];

let currentQuestion = 0;
let rightAnswer = 0;
let AUDIO_SUCCES = new Audio('sounds/success.mp3');
let AUDIO_FEEL = new Audio('sounds/feel.mp3');


function init(){
    document.getElementById('all_questions').innerHTML = questions.length;
    showQuestion();
}

function showQuestion(){

  if(currentQuestion >= questions.length){
    document.getElementById('endScreen').style = "";
    document.getElementById('questionBody').style = 'display: none';
      
    document.getElementById('amountOfQuestions').innerHTML = questions.length;
    document.getElementById('rightQuestions').innerHTML = rightAnswer;

    document.getElementById('header-img').src = './img/pohjakroon-prize.jpg';

  }else {

    let percent = (currentQuestion + 1) / questions.length * 100;
    document.getElementById('progressBar').innerHTML = ` ${percent}% `;
     document.getElementById('progressBar').style = `width : ${percent}% `;

    let question = questions[currentQuestion];
    document.getElementById('question-number').innerHTML = currentQuestion + 1;
  
    document.getElementById('question-text').innerHTML = question['question'];
    document.getElementById('answer_1').innerHTML = question['answer_1'];
    document.getElementById('answer_2').innerHTML = question['answer_2'];
    document.getElementById('answer_3').innerHTML = question['answer_3'];
    document.getElementById('answer_4').innerHTML = question['answer_4'];  
  } 
}

function answer(selection){
  let question = questions[currentQuestion];
  let selesctedQuestionNumber = selection.slice(-1);
  let correctAnswerText = `answer_${question['right_answer']}`;

  if(selesctedQuestionNumber == question['right_answer']){
    console.log("Richtige Antwort!!");
    document.getElementById(selection).parentNode.classList.add('bg-success');
    AUDIO_SUCCES.play();
    rightAnswer++;

  } else {
    
    document.getElementById(selection).parentNode.classList.add('bg-danger');
    document.getElementById(correctAnswerText).parentNode.classList.add('bg-success');
    AUDIO_FEEL.play();
  }
  document.getElementById('next-btn').disabled = false;
  
}

function nextQuestion(){
  currentQuestion++;
  document.getElementById('next-btn').disabled = true;
  resetAnswerButtons();
  showQuestion();

}

function resetAnswerButtons(){
  document.getElementById('answer_1').parentNode.classList.remove('bg-danger');
  document.getElementById('answer_1').parentNode.classList.remove('bg-success');
  document.getElementById('answer_2').parentNode.classList.remove('bg-danger');
  document.getElementById('answer_2').parentNode.classList.remove('bg-success');
  document.getElementById('answer_3').parentNode.classList.remove('bg-danger');
  document.getElementById('answer_3').parentNode.classList.remove('bg-success');
  document.getElementById('answer_4').parentNode.classList.remove('bg-danger');
  document.getElementById('answer_4').parentNode.classList.remove('bg-success');
}

function restartGame(){
  document.getElementById('header-img').src = './img/chenspec-education.jpg';
  document.getElementById('questionBody').style = '';
  document.getElementById('endScreen').style = 'display: none';

  currentQuestion = 0;
  rightAnswer = 0;
  init();

}


