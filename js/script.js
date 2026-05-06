// Dark Mode Toggle

const darkModeBtn = document.getElementById("darkModeToggle");

if(darkModeBtn){

    darkModeBtn.addEventListener("click", () => {

        document.body.classList.toggle("dark-mode");
    });
}


// Contact Form Validation

const contactForm = document.getElementById("contactForm");

if(contactForm){

    contactForm.addEventListener("submit", function(e){

        e.preventDefault();

        const name = document.getElementById("name").value;
        const email = document.getElementById("email").value;
        const message = document.getElementById("message").value;

        const formMessage = document.getElementById("formMessage");

        if(name === "" || email === "" || message === ""){

            formMessage.innerText = "Please fill all fields";
            formMessage.style.color = "red";

        }else{

            formMessage.innerText = "Message Sent Successfully!";
            formMessage.style.color = "green";

            contactForm.reset();
        }
    });
}