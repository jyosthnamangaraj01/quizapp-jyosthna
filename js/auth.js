// Register
if(document.getElementById("registerForm")){
document.getElementById("registerForm").addEventListener("submit", function(e){
  e.preventDefault();

  let username = document.getElementById("username").value;
  let email = document.getElementById("email").value;
  let password = document.getElementById("password").value;

  let users = getUsers();

  let exists = users.find(u => u.email === email);
  if(exists){
    alert("User already exists");
    return;
  }

  users.push({username, email, password});
  saveUsers(users);

  alert("Registered Successfully");
  window.location = "index.html";
});
}

// Login
if(document.getElementById("loginForm")){
document.getElementById("loginForm").addEventListener("submit", function(e){
  e.preventDefault();

  let email = document.getElementById("email").value;
  let password = document.getElementById("password").value;

  let users = getUsers();

  let user = users.find(u => u.email === email && u.password === password);

  if(user){
    localStorage.setItem("isLoggedIn", true);
    localStorage.setItem("currentUser", user.username);
    window.location = "dashboard.html";
  } else {
    alert("Invalid credentials");
  }
});
}