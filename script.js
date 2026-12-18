document.querySelectorAll(".question-before").forEach((question) => {
  question.addEventListener("click", () => {
    question.nextElementSibling.classList.toggle("active");
  });
});
