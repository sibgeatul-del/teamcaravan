const form = document.getElementById("signupForm");
const error = document.getElementById("error");

form.addEventListener("submit", function(e){

let messages = [];

const name = document.getElementById("name").value.trim();
const phone = document.getElementById("phone").value.trim();
const email = document.getElementById("email").value.trim();
const password = document.getElementById("password").value.trim();
const postcode = document.getElementById("postcode").value.trim();

if(name === ""){
messages.push("Name is required");
}

if(phone.length !== 11){
messages.push("Phone must be 11 digits");
}

if(email === ""){
messages.push("Email is required");
}

if(password.length < 6){
messages.push("Password must be at least 6 characters");
}

if(postcode.length !== 4){
messages.push("Postal code must be 4 digits");
}

if(messages.length > 0){
e.preventDefault();
error.textContent = messages.join(", ");
}

});