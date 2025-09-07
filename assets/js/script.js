//    <!-- JavaScript -->
      // Wait for DOM to be fully loaded
      document.addEventListener("DOMContentLoaded", function () {
        // Hero scroll button functionality
        // Hero scroll button functionality - FIXED VERSION
        const heroScrollBtn = document.querySelector(".hero-scroll-btn");
        if (heroScrollBtn) {
          heroScrollBtn.addEventListener("click", function (e) {
            e.preventDefault();
            const aboutSection = document.getElementById("about");
            if (aboutSection) {
              // Calculate position accounting for navbar
              const yOffset = -80;
              const y =
                aboutSection.getBoundingClientRect().top +
                window.pageYOffset +
                yOffset;

              window.scrollTo({
                top: y,
                behavior: "smooth",
              });
            }
          });
        }
        // Mobile Menu Toggle
        const mobileMenuButton = document.getElementById("mobile-menu-button");
        const mobileMenu = document.getElementById("mobile-menu");

        if (mobileMenuButton && mobileMenu) {
          mobileMenuButton.addEventListener("click", () => {
            mobileMenu.classList.toggle("hidden");
          });
        }

        // Initialize Typed.js for typing animation after a brief delay
        setTimeout(function () {
          // Check if element exists before initializing
          const typedNameElement = document.getElementById("typed-name");
          if (typedNameElement) {
            new Typed("#typed-name", {
              strings: ["Kiran Majeed"],
              typeSpeed: 100,
              showCursor: false,
              cursorChar: "|",
              startDelay: 500,
            });
          }

          // Check if element exists before initializing
          const typedTitleElement = document.getElementById("typed-title");
          if (typedTitleElement) {
            new Typed("#typed-title", {
              strings: [
                "Junior Web Developer",
                "WordPress Specialist",
                "Elementor Expert",
                "Laravel Developer",
              ],
              typeSpeed: 50,
              backSpeed: 30,
              backDelay: 1500,
              loop: true,
              startDelay: 1000,
              showCursor: false,
            });
          }
        }, 500); // Small delay to ensure DOM is ready

        // Initialize particles.js for particle background
        if (typeof particlesJS !== "undefined") {
          particlesJS("particles-js", {
            particles: {
              number: {
                value: 120,
                density: {
                  enable: true,
                  value_area: 800,
                },
              },
              color: {
                value: ["#7c3aed", "#743068", "#c4b5fd", "#a78bfa"],
              },
              shape: {
                type: "circle",
                stroke: {
                  width: 0,
                  color: "#000000",
                },
              },
              opacity: {
                value: 0.5,
                random: true,
                anim: {
                  enable: true,
                  speed: 1,
                  opacity_min: 0.1,
                  sync: false,
                },
              },
              size: {
                value: 3,
                random: true,
                anim: {
                  enable: true,
                  speed: 2,
                  size_min: 0.1,
                  sync: false,
                },
              },
              line_linked: {
                enable: true,
                distance: 150,
                color: "#7c3aed",
                opacity: 0.4,
                width: 1,
              },
              move: {
                enable: true,
                speed: 2,
                direction: "none",
                random: true,
                straight: false,
                out_mode: "out",
                bounce: false,
                attract: {
                  enable: true,
                  rotateX: 600,
                  rotateY: 1200,
                },
              },
            },
            interactivity: {
              detect_on: "canvas",
              events: {
                onhover: {
                  enable: true,
                  mode: "grab",
                },
                onclick: {
                  enable: true,
                  mode: "push",
                },
                resize: true,
              },
              modes: {
                grab: {
                  distance: 140,
                  line_linked: {
                    opacity: 1,
                  },
                },
                push: {
                  particles_nb: 4,
                },
              },
            },
            retina_detect: true,
          });
        }

        // Fade-in animation on scroll
        const fadeElements = document.querySelectorAll(".fade-in");
        const observer = new IntersectionObserver(
          (entries) => {
            entries.forEach((entry) => {
              if (entry.isIntersecting) {
                entry.target.classList.add("visible");
                observer.unobserve(entry.target);
              }
            });
          },
          { threshold: 0.1 }
        );

        fadeElements.forEach((element) => observer.observe(element));

        // Smooth scrolling for navigation links
        document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
          anchor.addEventListener("click", function (e) {
            e.preventDefault();

            const targetId = this.getAttribute("href");
            if (targetId === "#") return;

            const targetElement = document.querySelector(targetId);

            if (targetElement) {
              window.scrollTo({
                top: targetElement.offsetTop - 80,
                behavior: "smooth",
              });

              // Close mobile menu if open
              if (mobileMenu && !mobileMenu.classList.contains("hidden")) {
                mobileMenu.classList.add("hidden");
              }
            }
          });
        });

        // Back to top button functionality
        const backToTopButton = document.getElementById("back-to-top");
        if (backToTopButton) {
          window.addEventListener("scroll", () => {
            if (window.pageYOffset > 300) {
              backToTopButton.classList.remove("opacity-0", "invisible");
              backToTopButton.classList.add("opacity-100", "visible");
            } else {
              backToTopButton.classList.remove("opacity-100", "visible");
              backToTopButton.classList.add("opacity-0", "invisible");
            }
          });

          backToTopButton.addEventListener("click", () => {
            window.scrollTo({
              top: 0,
              behavior: "smooth",
            });
          });
        }
      });
