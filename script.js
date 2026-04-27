// 1. Select all sections and nav links
const sections = document.querySelectorAll('section, .home, .services, .skills, .projects, .contacts');
const navLinks = document.querySelectorAll('nav ul li a');

// 2. Set the options for the observer
const options = {
    threshold: 0.6
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            navLinks.forEach(link => link.classList.remove('active'));

            // Find the link that matches the current section's ID
            const id = entry.target.getAttribute('id');
            const activeLink = document.querySelector(`nav ul li a[href="#${id}"]`);

            if (activeLink) {
                activeLink.classList.add('active');
            }
        }
    });
}, options);

sections.forEach(section => {
    observer.observe(section);
});


let button = document.querySelector('.send');
let inputs = document.querySelectorAll('.inputs input');

button.addEventListener('click', () => {
    inputs.forEach(input => {
        setTimeout(() => {
            input.value = '';
        }), 2000
    });
});

let hirebtn = document.querySelector(".hire");

hirebtn.addEventListener('click', () => {
    window.location.href = "#contacts";
} )

