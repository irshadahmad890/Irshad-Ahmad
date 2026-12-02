document.addEventListener("DOMContentLoaded", () => {
    const menuToggle = document.querySelector(".menu-toggle");
    const navMenu = document.querySelector(".nav-menu");
    const navLinks = document.querySelectorAll(".nav-link");
    menuToggle?.addEventListener("click", () => {
        navMenu?.classList.toggle("mobile-open");
        const isOpen = navMenu?.classList.contains("mobile-open");
        menuToggle.setAttribute(
            "aria-expanded",
            isOpen ? "true" : "false"
        );
    });
    navLinks.forEach(link => {
        link.addEventListener("click", () => {
            navMenu?.classList.remove("mobile-open");
            menuToggle?.setAttribute(
                "aria-expanded",
                "false"
            );
        });
    });
    navLinks.forEach(link => {
        link.addEventListener("click", function (event) {
            const targetId = this.getAttribute("href");
            if (!targetId || !targetId.startsWith("#")) {
                return;
            }
            const targetSection = document.querySelector(targetId);
            if (targetSection) {
                event.preventDefault();
                targetSection.scrollIntoView({
                    behavior: "smooth",
                    block: "start"
                });
            }
        });
    });
    const header = document.querySelector(".header");
    window.addEventListener("scroll", () => {
        if (!header) return;
        if (window.scrollY > 50) {
            header.classList.add("scrolled");
        } else {
            header.classList.remove("scrolled");
        }
    });
    // Includes the education section automatically whenever its preserved markup is enabled.
    const sections = document.querySelectorAll("section[id]");
    const sectionObserver = new IntersectionObserver(
        (entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const currentSection = entry.target.id;
                    navLinks.forEach(link => {
                        link.classList.remove("active");
                        if (
                            link.getAttribute("href") ===
                            `#${currentSection}`
                        ) {
                            link.classList.add("active");
                        }
                    });
                }
            });
        },
        {
            threshold: 0.25
        }
    );
    sections.forEach(section => {
        sectionObserver.observe(section);
    });
    const animatedElements = document.querySelectorAll(
        ".section-title, " +
        ".about-content, " +
        ".service-card, " +
        ".project-card, " +
        ".timeline-item, " +
        ".contact-centered, " +
        ".contact-form"
    );
    animatedElements.forEach(element => {
        element.classList.add("reveal");
    });
    const revealObserver = new IntersectionObserver(
        (entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add("show");
                    observer.unobserve(entry.target);
                }
            });
        },
        {
            threshold: 0.12
        }
    );
    animatedElements.forEach(element => {
        revealObserver.observe(element);
    });
    const cardGroups = [
        ".service-card",
        ".project-card",
        ".timeline-item"
    ];
    cardGroups.forEach(selector => {
        const cards = document.querySelectorAll(selector);
        cards.forEach((card, index) => {
            card.style.transitionDelay =
                `${index * 0.08}s`;
        });
    });
    const heroContent = document.querySelector(".hero-content");
    if (heroContent) {
        heroContent.classList.add("hero-loaded");
    }
    const codeLines = document.querySelectorAll(
        ".code-window .code-line"
    );
    codeLines.forEach((line, index) => {
        line.style.opacity = "0";
        setTimeout(() => {
            line.style.opacity = "1";
            line.classList.add("code-line-show");
        }, 500 + index * 180);
    });
    const mouseIndicator = document.querySelector(
        ".scroll-mouse"
    );
    mouseIndicator?.addEventListener("click", () => {
        const aboutSection = document.querySelector("#about");
        if (aboutSection) {
            aboutSection.scrollIntoView({
                behavior: "smooth"
            });
        }
    });
    const scrollTopButton = document.querySelector(
        ".scroll-top"
    );
    window.addEventListener("scroll", () => {
        if (!scrollTopButton) return;
        if (window.scrollY > 500) {
            scrollTopButton.classList.add("visible");
        } else {
            scrollTopButton.classList.remove("visible");
        }
    });
    scrollTopButton?.addEventListener("click", () => {
        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });
    });
    const interactiveCards = document.querySelectorAll(
        ".project-card, .service-card, .skill-category-card, " +
        ".contact-info, .contact-form-wrapper"
    );
    const supportsPointerEffects = window.matchMedia(
        "(hover: hover) and (pointer: fine)"
    ).matches && !window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    ).matches;
    interactiveCards.forEach(card => {
        card.classList.add("interactive-card");
        if (!supportsPointerEffects) return;

        card.addEventListener("mousemove", event => {
            const rect = card.getBoundingClientRect();
            const x =
                event.clientX - rect.left;
            const y =
                event.clientY - rect.top;
            const centerX = rect.width / 2;
            const centerY = rect.height / 2;
            const rotateX =
                ((y - centerY) / centerY) * -1.5;
            const rotateY =
                ((x - centerX) / centerX) * 1.5;
            card.style.setProperty("--pointer-x", `${x}px`);
            card.style.setProperty("--pointer-y", `${y}px`);
            card.classList.add("is-pointer-active");
            card.style.transform =
                `perspective(900px)
                 rotateX(${rotateX}deg)
                 rotateY(${rotateY}deg)
                 translateY(-5px)`;
        });
        card.addEventListener("mouseleave", () => {
            card.style.transform =
                "perspective(900px) rotateX(0) rotateY(0)";
            card.classList.remove("is-pointer-active");
        });
    });
    const contactForm =
        document.querySelector(".contact-form");
    const formMessage =
        document.querySelector(".form-message");
    contactForm?.addEventListener("submit", async event => {
        event.preventDefault();
        const name =
            contactForm.querySelector("[name='name']");
        const email =
            contactForm.querySelector("[name='email']");
        const message =
            contactForm.querySelector("[name='message']");
        if (!name?.value.trim()) {
            showFormMessage(
                "Please enter your name.",
                "error"
            );
            name?.focus();
            return;
        }
        if (!email?.value.trim()) {
            showFormMessage(
                "Please enter your email address.",
                "error"
            );
            email?.focus();
            return;
        }
        const emailPattern =
            /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailPattern.test(email.value)) {
            showFormMessage(
                "Please enter a valid email address.",
                "error"
            );
            email.focus();
            return;
        }
        if (!message?.value.trim()) {
            showFormMessage(
                "Please enter your message.",
                "error"
            );
            message?.focus();
            return;
        }
        const submitButton =
            contactForm.querySelector(".submit-button");
        const originalButtonText = submitButton?.textContent;

        if (submitButton) {
            submitButton.disabled = true;
            submitButton.textContent = "Sending...";
        }

        try {
            const response = await fetch(
                "https://api.web3forms.com/submit",
                {
                    method: "POST",
                    body: new FormData(contactForm),
                    headers: {
                        Accept: "application/json"
                    }
                }
            );
            const result = await response.json();

            if (!response.ok || !result.success) {
                throw new Error("Web3Forms submission failed.");
            }

            showFormMessage(
                "Thank you! Your message was sent.",
                "success"
            );
            contactForm.reset();
        } catch (error) {
            showFormMessage(
                "Something went wrong. Please email me directly.",
                "error"
            );
        } finally {
            if (submitButton) {
                submitButton.disabled = false;
                submitButton.textContent = originalButtonText;
            }
        }
    });
    function showFormMessage(text, type) {
        if (!formMessage) return;
        formMessage.textContent = text;
        formMessage.className =
            `form-message ${type}`;
    }
    const currentYear =
        document.querySelector(".current-year");
    if (currentYear) {
        currentYear.textContent =
            new Date().getFullYear();
    }
    const heroBackground =
        document.querySelector(".hero-background");
    window.addEventListener("scroll", () => {
        if (!heroBackground) return;
        const scrollPosition = window.scrollY;
        if (scrollPosition < window.innerHeight) {
            heroBackground.style.transform =
                `translateY(${scrollPosition * 0.15}px)`;
        }
    });
    document.body.classList.add("page-loaded");

    const siteLoader = document.querySelector(".site-loader");
    const dismissLoader = () => {
        window.setTimeout(() => {
            document.body.classList.remove("is-loading");
            siteLoader?.setAttribute("aria-hidden", "true");
        }, 750);
    };

    if (document.readyState === "complete") {
        dismissLoader();
    } else {
        window.addEventListener("load", dismissLoader, { once: true });
    }
});
