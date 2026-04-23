let index = 0;
let score = 0;
let selected = null;

function loadQuestion(){
  let q = quizData[index];
  document.getElementById("question").innerText = q.question;

  let optionsHTML = "";
  q.options.forEach(opt => {
    optionsHTML += `<button class="option-btn" onclick="selectOption(this, '${opt}')">${opt}</button>`;
  });

  document.getElementById("options").innerHTML = optionsHTML;

  document.getElementById("progress").innerText =
    `Question ${index + 1} / ${quizData.length}`;

  selected = null; // reset selection
}

function selectOption(btn, ans){
  selected = ans;

  // remove previous selection
  let buttons = document.querySelectorAll(".option-btn");
  buttons.forEach(b => b.style.background = "#28a745");

  // highlight selected
  btn.style.background = "#ffc107";
}

function nextQuestion(){
  if(selected === null){
    alert("Please select an option");
    return;
  }

  if(selected === quizData[index].correct){
    score++;
  }

  index++;

  if(index < quizData.length){
    loadQuestion();
  } else {
    localStorage.setItem("score", score);
    window.location = "result.html";
  }
}

loadQuestion();