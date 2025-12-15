window.onscroll = function() { scrollFunction() };

function scrollFunction() {
    const navbar = document.querySelector('.navbar');
    const logo = document.querySelector('.logo img');
    const header = document.querySelector('.header');

    if (document.body.scrollTop > 80 || document.documentElement.scrollTop > 80) {
        // Shrink navbar and logo
        navbar.style.fontSize = '14px';  
        logo.style.height = '60px';      
        header.style.padding = '5px 5%'; 
        header.style.background = '#ec3c20';
    } else {
        // Reset to default size when scrolling up
        navbar.style.fontSize = '16px';  
        logo.style.height = '80px';      
        header.style.padding = '10px 5%';
        header.style.background = 'transparent';
    }
}      

var swiper = new Swiper('.swiper', {
    loop: true,
    navigation: {
        nextEl: '.swiper-button-next',
        prevEl: '.swiper-button-prev',
    },
    autoplay: {
        delay: 3000,
        disableOnInteraction: false,
    },
});

document.addEventListener("DOMContentLoaded", function () {
    const menu = document.querySelector(".dropdown-menu");
    const toggleBtn = document.querySelector(".toggle-btn"); 
    const closeBtn = document.querySelector(".close-btn");

    toggleBtn.addEventListener("click", function () {
        menu.classList.toggle("open");
    });

    closeBtn.addEventListener("click", function () {
        menu.classList.remove("open");
    });

    // Close menu when clicking outside of it
    document.addEventListener("click", function (event) {
        if (!menu.contains(event.target) && !toggleBtn.contains(event.target)) {
            menu.classList.remove("open");
        }
    });
});


document.addEventListener('DOMContentLoaded', function() {
    const menuNavbar = document.querySelector('.menu-navbar');
    if (!menuNavbar) {
        console.error("Error: .menu-navbar element not found.");
        return;
    }

    const stickyOffset = 70; // The distance from the top where it should become fixed
    let originalOffsetTop = menuNavbar.offsetTop;
    let isSticky = false;
    let navbarHeight = menuNavbar.offsetHeight; // Get initial navbar height

    function handleScroll() {
        const scrollTop = window.scrollY || document.documentElement.scrollTop;

        if (scrollTop >= originalOffsetTop - stickyOffset && !isSticky) {
            // Make it fixed
            menuNavbar.style.position = 'fixed';
            menuNavbar.style.top = stickyOffset + 'px';
            menuNavbar.style.left = '0'; 
            menuNavbar.style.width = '100%'; // Ensure it spans the width
            isSticky = true;
            navbarHeight = menuNavbar.offsetHeight; // Update navbar height when sticky
        } else if (scrollTop < originalOffsetTop - stickyOffset && isSticky) {
            // Revert to its original static/relative position
            menuNavbar.style.position = '';
            menuNavbar.style.top = '';
            menuNavbar.style.left = '';
            menuNavbar.style.width = '';
            isSticky = false;
            navbarHeight = menuNavbar.offsetHeight; // Update navbar height when not sticky
        }
    }

    window.addEventListener('load', () => {
        originalOffsetTop = menuNavbar.offsetTop;
        navbarHeight = menuNavbar.offsetHeight; // Get height after full load
        handleScroll();
    });

    window.addEventListener('scroll', handleScroll);

    // Smooth scrolling for navigation links with offset
    const navLinks = menuNavbar.querySelectorAll('a[href^="#"]');
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();

            const targetId = this.getAttribute('href');
            const targetElement = document.querySelector(targetId);

            if (targetElement) {
                const targetOffsetTop = targetElement.offsetTop;
                const adjustedScrollPosition = targetOffsetTop - navbarHeight - 100; // Subtract navbar height and an additional offset 

                window.scrollTo({
                    top: adjustedScrollPosition,
                    behavior: 'smooth'
                });
            }
        });
    });
});



// HIGHLIGHTING ACTIVE PAGE



document.addEventListener('DOMContentLoaded', function() {
    const navLinks = document.querySelectorAll('.navbar a');
    const currentPage = window.location.pathname.split('/').pop(); // Get the filename of the current page

    navLinks.forEach(link => {
        const linkPath = link.getAttribute('href').split('/').pop();
        if (linkPath === currentPage) {
            link.classList.add('active');
        }
    });
});



// LINKING MENU NAVBAR TO CATEGORIES



document.addEventListener('DOMContentLoaded', function() {
    // Check if there's a hash in the URL on page load
    if (window.location.hash) {
        const targetId = window.location.hash;
        const targetElement = document.querySelector(targetId);

        if (targetElement) {
            // Adjust scroll position to account for your sticky navbar and desired offset
            const navbarHeight = document.querySelector('.menu-navbar')?.offsetHeight || 0;
            const offset = 300; // Your desired offset

            const adjustedScrollPosition = targetElement.offsetTop - navbarHeight - offset;

            // Smoothly scroll to the target section
            window.scrollTo({
                top: adjustedScrollPosition,
                behavior: 'smooth'
            });
        }
    }
});