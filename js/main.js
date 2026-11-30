(() => {
  const EMAIL = "hummad396@gmail.com";

  // 1. Mobile navbar menu toggle
  const navToggle = document.getElementById("nav-toggle");
  const primaryNav = document.getElementById("primary-nav");

  if (navToggle && primaryNav) {
    navToggle.addEventListener("click", () => {
      const isOpen = primaryNav.classList.toggle("is-open");
      navToggle.setAttribute("aria-expanded", String(isOpen));
    });

    primaryNav.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        primaryNav.classList.remove("is-open");
        navToggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  // 2. Project category filter
  const filterButtons = document.querySelectorAll(".filter-btn");
  const projectCards = document.querySelectorAll(".project-card");

  filterButtons.forEach((button) => {
    button.addEventListener("click", () => {
      const selected = button.getAttribute("data-filter");

      filterButtons.forEach((btn) => {
        const active = btn === button;
        btn.classList.toggle("is-active", active);
        btn.setAttribute("aria-pressed", String(active));
      });

      projectCards.forEach((card) => {
        const categories = (card.getAttribute("data-category") || "").split(" ");
        const visible = selected === "all" || categories.includes(selected);
        card.classList.toggle("is-hidden", !visible);
      });
    });
  });

  // 3. Copy email button
  const copyBtn = document.getElementById("copy-email-btn");
  if (copyBtn) {
    copyBtn.addEventListener("click", async () => {
      const original = copyBtn.textContent;
      try {
        await navigator.clipboard.writeText(EMAIL);
        copyBtn.textContent = "Copied hummad396@gmail.com";
      } catch (_) {
        copyBtn.textContent = EMAIL;
      }
      window.setTimeout(() => {
        copyBtn.textContent = original;
      }, 2200);
    });
  }

  // 4. Simple contact form validation
  const contactForm = document.getElementById("contact-form");
  const formStatus = document.getElementById("form-status");

  if (contactForm && formStatus) {
    contactForm.addEventListener("submit", (event) => {
      event.preventDefault();

      const nameInput = document.getElementById("sender-name");
      const emailInput = document.getElementById("sender-email");
      const focusInput = document.getElementById("project-type");
      const messageInput = document.getElementById("project-message");

      const errorName = document.getElementById("error-name");
      const errorEmail = document.getElementById("error-email");
      const errorMessage = document.getElementById("error-message");

      const nameVal = nameInput.value.trim();
      const emailVal = emailInput.value.trim();
      const messageVal = messageInput.value.trim();

      const validName = nameVal.length >= 2;
      const validEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailVal);
      const validMessage = messageVal.length >= 10;

      nameInput.classList.toggle("is-invalid", !validName);
      errorName.textContent = validName ? "" : "Please enter your name (at least 2 characters).";
      errorName.classList.toggle("is-visible", !validName);

      emailInput.classList.toggle("is-invalid", !validEmail);
      errorEmail.textContent = validEmail ? "" : "Please enter a valid email address.";
      errorEmail.classList.toggle("is-visible", !validEmail);

      messageInput.classList.toggle("is-invalid", !validMessage);
      errorMessage.textContent = validMessage
        ? ""
        : "Please describe your project scope (at least 10 characters).";
      errorMessage.classList.toggle("is-visible", !validMessage);

      if (!validName || !validEmail || !validMessage) {
        formStatus.className = "form-status";
        formStatus.textContent = "";
        return;
      }

      formStatus.className = "form-status is-success";
      formStatus.textContent = `Thanks, ${nameVal}! Your ${focusInput.value} inquiry is ready — send directly to ${EMAIL} or await follow-up.`;
      contactForm.reset();
    });
  }
})();

