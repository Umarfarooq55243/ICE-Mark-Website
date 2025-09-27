 document.addEventListener('DOMContentLoaded', function() {
    // Function to handle smooth scrolling
    function smoothScroll(target) {
        const element = document.querySelector(target);
        if (element) {
            // Calculate the offset to account for fixed navbar
            const navHeight = document.querySelector('nav').offsetHeight;
            const elementPosition = element.getBoundingClientRect().top + window.pageYOffset;
            const offsetPosition = elementPosition - navHeight;

            window.scrollTo({
                top: offsetPosition,
                behavior: 'smooth'
            });
        }
    }

    // Toggle Menu Function (keeping the existing functionality)
    function toggleMenu() {
        const navLinks = document.querySelector(".nav-links");
        const hamburger = document.querySelector(".hamburger");
        const rightBtn = document.querySelector(".right-btn").cloneNode(true);
        
        navLinks.classList.toggle("show");
        
        // Check if we need to add the button to mobile menu
        if (navLinks.classList.contains("show")) {
            hamburger.style.visibility = "hidden";
            
            // Add the "Locate Us" button to the mobile menu if it's not already there
            if (!navLinks.querySelector(".right-btn")) {
                navLinks.appendChild(rightBtn);
                
                // Add click event listener to the mobile "Locate Us" button
                const mobileLocateUsBtn = navLinks.querySelector('button');
                if (mobileLocateUsBtn) {
                    mobileLocateUsBtn.addEventListener('click', function(e) {
                        e.preventDefault();
                        smoothScroll('.locate-us-section');
                        toggleMenu(); // Close the menu
                    });
                }
            }
               
        } else {
            setTimeout(() => {
                hamburger.style.visibility = "visible";
            }, 300);
        }
    }

    // Add click event listeners to navigation links
    const navLinks = document.querySelectorAll('.nav-links a');
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            
            // Get the target section based on link text
            let target;
            switch(this.textContent.trim()) {
                case 'Home':
                    target = '.landing-page';
                    break;
                case 'Menu':
                    target = '.menu-container';
                    break;
                case 'About Us':
                    target = '.about-us-section';
                    break;
                default:
                    return;
            }
            
            // Smooth scroll to target
            smoothScroll(target);
            
            // Close mobile menu if open
            const navLinksContainer = document.querySelector('.nav-links');
            if (navLinksContainer.classList.contains('show')) {
                toggleMenu();
            }
        });
    });

    // Add click event listener to "View Menu" button on landing page
    const viewMenuBtn = document.querySelector('.landing-page .btn');
    if (viewMenuBtn) {
        viewMenuBtn.addEventListener('click', function(e) {
            e.preventDefault();
            smoothScroll('.menu-container');
        });
    }

    // Add click event listeners to ALL "Locate Us" buttons (desktop and mobile)
    const locateUsButtons = document.querySelectorAll('.right-btn button, .nav-links button');
    locateUsButtons.forEach(button => {
        button.addEventListener('click', function(e) {
            e.preventDefault();
            smoothScroll('.locate-us-section');
            
            // If in mobile menu, close the menu
            const navLinksContainer = document.querySelector('.nav-links');
            if (navLinksContainer.classList.contains('show')) {
                toggleMenu();
            }
        });
    });

    // Expose toggleMenu to global scope for existing onclick attributes
    window.toggleMenu = toggleMenu;
});

document.addEventListener("DOMContentLoaded", function () {
    let whatsappBtn = document.querySelector(".whatsapp-icon");
    whatsappBtn.style.opacity = "0";
    whatsappBtn.style.transition = "opacity 1s ease-in-out";

    setTimeout(() => {
        whatsappBtn.style.opacity = "1";
    }, 1000);
});
