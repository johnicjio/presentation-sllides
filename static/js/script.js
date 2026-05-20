// ======================================
// CYBER SECURE PORTAL JAVASCRIPT
// ======================================

console.log("Cyber Secure Portal Loaded");


// ======================================
// TABLE SEARCH FUNCTION
// ======================================

const searchInput = document.getElementById("searchInput");

if(searchInput){

    searchInput.addEventListener("keyup", function(){

        let filter =
        searchInput.value.toLowerCase();

        let rows =
        document.querySelectorAll("table tr");

        rows.forEach((row,index)=>{

            // SKIP HEADER

            if(index === 0) return;

            let text =
            row.innerText.toLowerCase();

            row.style.display =
            text.includes(filter)
            ? ""
            : "none";

        });

    });

}


// ======================================
// SIMPLE FORM VALIDATION
// ======================================

const forms =
document.querySelectorAll("form");

forms.forEach(form => {

    form.addEventListener("submit", function(e){

        const inputs =
        form.querySelectorAll("input[required], textarea[required], select[required]");

        let valid = true;

        inputs.forEach(input => {

            if(input.value.trim() === ""){

                valid = false;

                input.style.border =
                "1px solid red";

            }
            else{

                input.style.border =
                "1px solid #cbd5e1";

            }

        });

        if(!valid){

            e.preventDefault();

            alert(
                "Please fill all required fields."
            );

        }

    });

});


// ======================================
// ALERT MESSAGE AUTO HIDE
// ======================================

setTimeout(()=>{

    const errorMessages =
    document.querySelectorAll(".error-message");

    errorMessages.forEach(msg=>{

        msg.style.display = "none";

    });

},4000);


// ======================================
// SIDEBAR NAVIGATION ACTIVE HIGHLIGHT
// ======================================

document.addEventListener("DOMContentLoaded", () => {
    const currentPath = window.location.pathname;
    const navLinks = document.querySelectorAll(".sidebar ul li a");

    navLinks.forEach(link => {
        const href = link.getAttribute("href");
        // Check if the current pathname matches the link's href
        if (href === currentPath || (currentPath === "/" && href === "/")) {
            link.classList.add("active");
        } else if (currentPath !== "/" && href !== "/" && currentPath.startsWith(href)) {
            // Also handle sub-paths
            link.classList.add("active");
        }
    });

    // Awareness guidelines toggle
    const toggleButtons = document.querySelectorAll(".toggle-guidelines-btn");
    toggleButtons.forEach(button => {
        button.addEventListener("click", () => {
            const card = button.closest(".awareness-card");
            if (!card) return;

            const box = card.querySelector(".precautions-box");
            if (!box) return;

            const isOpen = box.classList.contains("open");
            if (isOpen) {
                box.classList.remove("open");
                button.innerHTML = 'View Guidelines <i class="fa-solid fa-chevron-down"></i>';
            } else {
                box.classList.add("open");
                button.innerHTML = 'Hide Guidelines <i class="fa-solid fa-chevron-up"></i>';
            }
        });
    });
});