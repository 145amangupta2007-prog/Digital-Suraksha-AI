
const languageBtn = document.getElementById("languageBtn");
const intro = document.getElementById("intro");

let currentLanguage = "hi";

languageBtn.addEventListener("click", function () {
  if (currentLanguage === "hi") {
    intro.textContent = "Your digital safety, now powered by AI.";
    languageBtn.textContent = "English / हिंदी";
    currentLanguage = "en";
  } else {
    intro.textContent = "आपकी डिजिटल सुरक्षा, अब AI के साथ।";
    languageBtn.textContent = "हिंदी / English";
    currentLanguage = "hi";
  }
});
