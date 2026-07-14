const contactButton = document.getElementById("contactButton");
const message = document.getElementById("message");

contactButton.addEventListener("click", function () {
  message.textContent = "多謝你聯絡我！我正在學習 AI Web Development。";
});