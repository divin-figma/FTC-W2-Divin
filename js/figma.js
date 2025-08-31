 // JS for bar chart animation
        window.addEventListener('load', () => {
            const bars = document.querySelectorAll('.bar');
            bars.forEach((bar, index) => {
                setTimeout(() => {
                    bar.style.animationPlayState = 'running';
                }, index * 100);
            });

            // Additional JS for feature hover animation (already in CSS, but can add more if needed)
            const features = document.querySelectorAll('.feature');
            features.forEach((feature, index) => {
                setTimeout(() => {
                    feature.style.opacity = '1';
                    feature.style.transform = 'translateY(0)';
                }, index * 200);
            });
        });

        // Intersection Observer for fade-in on scroll
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('visible');
                }
            });
        }, { threshold: 0.1 });

        document.querySelectorAll('.feature, .transaction-image').forEach(el => {
            el.style.opacity = '0';
            el.style.transform = 'translateY(20px)';
            el.style.transition = 'opacity 0.5s, transform 0.5s';
            observer.observe(el);
        });
        //W3
        document.addEventListener('DOMContentLoaded', function() {
            const elements = document.querySelectorAll('.benefit3, .transaction3-history3');
            elements.forEach((el, index) => {
                setTimeout(() => {
                    el.style.opacity = '1';
                    el.style.transform = 'translateY(0)';
                }, index * 200); // Staggered animation delay of 200ms per element
            });
        });
        //W4
        // Simple JS for animation trigger if needed, but CSS handles it
        document.addEventListener('DOMContentLoaded', () => {
            const steps = document.querySelectorAll('.step');
            steps.forEach(step => {
                step.style.opacity = 0; // Ensure initial opacity for animation
            });
        });
        //W5
        // Animation simple : apparition progressive des cartes
window.addEventListener("scroll", () => {
  document.querySelectorAll(".card").forEach((card, i) => {
    const position = card.getBoundingClientRect().top;
    const windowHeight = window.innerHeight;

    if (position < windowHeight - 100) {
      card.style.opacity = "1";
      card.style.transform = "translateY(0)";
      card.style.transitionDelay = `${i * 0.3}s`;
    }
  });
});
        //W6
         const btnWith = document.getElementById("btn-with");
const btnWithout = document.getElementById("btn-without");

const withContent = document.getElementById("with-content");
const withoutContent = document.getElementById("without-content");

const withImg = document.getElementById("with-img");
const withoutImg = document.getElementById("without-img");

btnWith.addEventListener("click", () => {
  btnWith.classList.add("active");
  btnWithout.classList.remove("active");

  withContent.classList.add("active");
  withoutContent.classList.remove("active");

  withImg.classList.add("active");
  withoutImg.classList.remove("active");
});

btnWithout.addEventListener("click", () => {
  btnWithout.classList.add("active");
  btnWith.classList.remove("active");

  withoutContent.classList.add("active");
  withContent.classList.remove("active");

  withoutImg.classList.add("active");
  withImg.classList.remove("active");
});
        //W8
        let currentPage = 1;
        const totalPages = 3;

        function goToPage(page) {
            currentPage = page;
            updatePagination();
            animateCards();
        }

        function previousPage() {
            if (currentPage > 1) {
                currentPage--;
                updatePagination();
                animateCards();
            }
        }

        function nextPage() {
            if (currentPage < totalPages) {
                currentPage++;
                updatePagination();
                animateCards();
            }
        }

        function updatePagination() {
            const dots = document.querySelectorAll('.pagination8-dot');
            dots.forEach((dot, index) => {
                if (index === currentPage - 1) {
                    dot.classList.add('active');
                } else {
                    dot.classList.remove('active');
                }
            });
        }

        function animateCards() {
            const cards = document.querySelectorAll('.testimonial-card8');
            cards.forEach((card, index) => {
                card.style.animation = 'none';
                setTimeout(() => {
                    card.style.animation = `slideUp 0.8s ease ${index * 0.1}s both`;
                }, 50);
            });
        }

        // Hover effect for cards
        document.querySelectorAll('.testimonial-card8').forEach(card => {
            card.addEventListener('mouseenter', function() {
                this.style.transform = 'translateY(-10px)';
            });
            
            card.addEventListener('mouseleave', function() {
                this.style.transform = 'translateY(0)';
            });
        });

        // Initial animation on load
        window.addEventListener('load', () => {
            document.querySelectorAll('.testimonial-card8').forEach((card, index) => {
                card.style.animationDelay = `${index * 0.2}s`;
            });
        });
        //W9
         const toggle = document.getElementById('billing-toggle');
        const freePrice = document.querySelector('#free-plan .plan9-price9');
        const proPrice = document.querySelector('#pro-plan .plan9-price9');
        const ultimatePrice = document.querySelector('#ultimate-plan .plan9-price9');

        toggle.addEventListener('change', function() {
            if (this.checked) {
                // Yearly billing
                freePrice.innerHTML = '$0 <span>/year</span>';
                proPrice.innerHTML = '$50 <span>/year</span>'; // 12 * 12 * 0.35 ≈ 50
                ultimatePrice.innerHTML = '$138 <span>/year</span>'; // 33 * 12 * 0.35 ≈ 138
            } else {
                // Monthly billing
                freePrice.innerHTML = '$0 <span>/month</span>';
                proPrice.innerHTML = '$12 <span>/month</span>';
                ultimatePrice.innerHTML = '$33 <span>/month</span>';
            }
        });
        //W10
        // Optional JS for additional animations or interactions if needed
        // For example, you could add more dynamic effects here
        document.addEventListener('DOMContentLoaded', () => {
            // Any JS code for enhancements
        });
        //W11
        // Optional JS for additional interactions
        document.addEventListener('DOMContentLoaded', () => {
            // You can add more dynamic animations or effects here if needed
        });
        
        // Mobile Navbar Toggle
document.addEventListener('DOMContentLoaded', () => {
    const hamburger = document.getElementById('hamburger');
    const navMenu = document.getElementById('nav-menu');
    const actions = document.querySelector('.actions');

    hamburger.addEventListener('click', () => {
        navMenu.classList.toggle('active');
        actions.classList.toggle('active');
    });
});