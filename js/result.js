let score = localStorage.getItem("score");
document.getElementById("score").innerText = "Your Score: " + score;

function restart(){
  window.location = "dashboard.html";
}