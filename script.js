const navToggle = document.querySelector(".nav-toggle");
const topbarLinks = document.querySelector(".topbar-links");
const progressInputs = document.querySelectorAll("[data-progress]");
const progressBar = document.querySelector("#progress-bar");
const progressText = document.querySelector("#progress-text");

if (navToggle && topbarLinks) {
  navToggle.addEventListener("click", () => {
    const isOpen = topbarLinks.classList.toggle("is-open");
    navToggle.setAttribute("aria-expanded", String(isOpen));
  });
}

function updateProgress() {
  if (!progressBar || !progressText || progressInputs.length === 0) {
    return;
  }

  const checkedCount = [...progressInputs].filter((input) => input.checked).length;
  const percentage = Math.round((checkedCount / progressInputs.length) * 100);

  progressBar.style.width = `${percentage}%`;
  progressText.textContent = `当前完成度 ${percentage}%`;
}

progressInputs.forEach((input) => {
  input.addEventListener("change", updateProgress);
});

updateProgress();
