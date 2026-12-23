
// Select all navigation links
let navLinks = document.querySelectorAll("nav ul li a");

// Add click event to every link
navLinks.forEach(function(link) {

    link.addEventListener("click", function(event) {

        event.preventDefault();

        // Get the section ID
        let sectionId = link.getAttribute("href");

        // Find the section
        let section = document.querySelector(sectionId);

        // Scroll to that section
        section.scrollIntoView({
            behavior: "smooth"
        });

    });

});
