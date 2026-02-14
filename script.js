const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        observer.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.15 }
);

document.querySelectorAll(".reveal").forEach((el) => observer.observe(el));

document.querySelectorAll(".booking-form").forEach((form) => {
  const button = form.querySelector("button");
  const defaultLabel = button ? button.textContent : "Submit";

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    if (!button) return;

    button.textContent = "Request Sent";
    button.disabled = true;

    setTimeout(() => {
      button.textContent = defaultLabel;
      button.disabled = false;
      form.reset();
    }, 1600);
  });
});
