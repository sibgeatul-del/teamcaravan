// ===== SELECT ELEMENTS =====
const loginLink = document.querySelector('nav a:last-child');
const popup = document.querySelector(".pop_login");
const form = document.querySelector(".pop form");
const email = document.querySelector("#email");
const password = document.querySelector("#password");
const error = document.querySelector(".error");


// ===== OPEN LOGIN POPUP =====
loginLink.addEventListener("click", function(e){
    e.preventDefault();
    popup.style.display = "flex";
});


// ===== CLOSE POPUP WHEN CLICKING OUTSIDE =====
popup.addEventListener("click", function(e){
    if(e.target === popup){
        popup.style.display = "none";
    }
});


// ===== FORM VALIDATION =====
form.addEventListener("submit", function(e){

    let messages = [];

    // email validation
    if(email.value.trim() === ""){
        messages.push("Email is required");
    }

    // password validation
    if(password.value.length < 6){
        messages.push("Password must be at least 6 characters");
    }

    if(messages.length > 0){
        e.preventDefault();
        error.textContent = messages.join(", ");
    }

});