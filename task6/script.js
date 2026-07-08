// =========================
// ELECTRIC SCOOTER HUB
// script.js
// =========================

// Live Search
function searchScooter() {

    let input = document.getElementById("search").value.toLowerCase();

    let cards = document.querySelectorAll(".scooter-card");

    cards.forEach(function(card){

        let title = card.querySelector("h4").innerText.toLowerCase();

        if(title.includes(input)){

            card.style.display="block";

        }else{

            card.style.display="none";

        }

    });

}

// Book Now Button

function bookScooter(model){

    alert("✅ Thank You!\n\nYou selected : " + model);

}

// =========================
// Contact Form
// =========================

const form=document.getElementById("contactForm");

if(form){

form.addEventListener("submit",function(e){

e.preventDefault();

let name=document.getElementById("name").value.trim();

let email=document.getElementById("email").value.trim();

let message=document.getElementById("message").value.trim();

if(name=="" || email==""){

alert("Please fill all required fields.");

return;

}

let emailPattern=/^[^ ]+@[^ ]+\.[a-z]{2,3}$/;

if(!email.match(emailPattern)){

alert("Enter Valid Email");

return;

}

alert("✅ Enquiry Submitted Successfully!");

form.reset();

});

}
// ==========================
// Dark Mode
// ==========================

let darkMode = false;

function toggleTheme(){

    darkMode = !darkMode;

    if(darkMode){

        document.body.style.background = "#111";
        document.body.style.color = "#fff";

        document.querySelectorAll(".card").forEach(card=>{
            card.style.background="#222";
            card.style.color="#fff";
        });

    }else{

        document.body.style.background="#f8f9fa";
        document.body.style.color="#222";

        document.querySelectorAll(".card").forEach(card=>{
            card.style.background="#fff";
            card.style.color="#222";
        });

    }

}

// ==========================
// Scroll To Top Button
// ==========================

const topBtn = document.createElement("button");

topBtn.innerHTML = "⬆";

topBtn.id = "topBtn";

topBtn.style.position = "fixed";
topBtn.style.bottom = "20px";
topBtn.style.right = "20px";
topBtn.style.padding = "12px 16px";
topBtn.style.border = "none";
topBtn.style.borderRadius = "50%";
topBtn.style.background = "#ffc107";
topBtn.style.cursor = "pointer";
topBtn.style.display = "none";
topBtn.style.zIndex = "999";

document.body.appendChild(topBtn);

window.addEventListener("scroll",function(){

    if(window.scrollY>250){

        topBtn.style.display="block";

    }else{

        topBtn.style.display="none";

    }

});

topBtn.onclick=function(){

    window.scrollTo({

        top:0,

        behavior:"smooth"

    });

};

// ==========================
// Welcome Message
// ==========================

window.onload=function(){

    console.log("Welcome to Electric Scooter Hub 🚀");

};

// ==========================
// Card Hover Effect
// ==========================

document.querySelectorAll(".card").forEach(card=>{

    card.addEventListener("mouseenter",()=>{

        card.style.transform="translateY(-10px)";

    });

    card.addEventListener("mouseleave",()=>{

        card.style.transform="translateY(0px)";

    });

});