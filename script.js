// JavaScript to open dropdown on hover
        document.querySelectorAll('.nav-links li').forEach(item => {
            item.addEventListener('mouseenter', () => {
                const submenu = item.querySelector('.submenu');
                if (submenu) submenu.style.display = 'block';
            });
            item.addEventListener('mouseleave', () => {
                const submenu = item.querySelector('.submenu');
                if (submenu) submenu.style.display = 'none';
            });
        });
    

// JavaScript for the image slider

    let slides = document.querySelectorAll('.slide');
    let index = 0;

    setInterval(() => {
        slides[index].classList.remove('active');
        index = (index + 1) % slides.length;
        slides[index].classList.add('active');
    }, 3000); // 3 seconds




// Script for impact section
    document.addEventListener("DOMContentLoaded", function () {
    const counters = document.querySelectorAll(".counter");

    counters.forEach(counter => {
        counter.innerText = "0";
        const updateCounter = () => {
            const target = +counter.getAttribute("data-target");
            const current = +counter.innerText;
            const increment = target / 100;

            if (current < target) {
                counter.innerText = `${Math.ceil(current + increment)}`;
                setTimeout(updateCounter, 20);
            } else {
                counter.innerText = target;
            }
        };
        updateCounter();
    });
});


// Script for the MENU TOGGLE
document.getElementById('mobile-menu').addEventListener('click', function() {
    document.querySelector('.nav-links').classList.toggle('active');
});


// JavaScript for the cause swiper
var swiper = new Swiper(".causeSwiper", {
    slidesPerView: 4,
    spaceBetween: 20,
    loop: true,
    autoplay: {
        delay: 3000,
        disableOnInteraction: false,
    },
    breakpoints: {
        0: { slidesPerView: 1 },
        576: { slidesPerView: 2 },
        768: { slidesPerView: 3 },
        992: { slidesPerView: 4 }
    }
});



// Optional: Pause animation on hover
const logos = document.getElementById("logos");

logos.addEventListener("mouseenter", () => {
  logos.style.animationPlayState = "paused";
});

logos.addEventListener("mouseleave", () => {
  logos.style.animationPlayState = "running";
});


// Optional: Pause animation on hover
    // Wait for page to fully load
    // Hide preloader after 2 seconds
    setTimeout(() => {
      document.getElementById("preloader").classList.add("hidden");
    }, 1000); // 2000ms = 2 seconds
