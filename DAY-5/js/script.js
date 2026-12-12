const registrationform=document.getElementById("registration-form");
const loginform=document.getElementById("login-form");

function saveData() {
    const fullname=document.getElementById("fullname").value.trim();
  const username = document.getElementById("username").value.trim();
    const password = document.getElementById("password").value;
    const email = document.getElementById("email").value;
    const cnfpassword = document.getElementById("confirm-password").value;
    if(password!==cnfpassword){
        alert("Password and Confirm Password do not match");
        return;
    }
    else{const usrdata={
        fullname:fullname,
        username:username,
        password:password,
        email:email
    }

localStorage.setItem("usrdata", JSON.stringify(usrdata));
  alert("Registration successful");
  location.href="login.html";
}}



function login(){

    const usrdata=JSON.parse(localStorage.getItem("usrdata"));
    let username=document.getElementById("username").value;
    let password=document.getElementById("password").value;

    if(username==usrdata.username&&password==usrdata.password){
        alert("Login successful");
        window.location.href="../HTML/HomePage.html";
    }
    else{
        alert("Login failed");
    }
}

if (registrationform) {

    registrationform.addEventListener("submit", function(event) {

        event.preventDefault();

        saveData();

    });

}

if (loginform) {

    loginform.addEventListener("submit", function(event) {

        event.preventDefault();

        login();

    });
}