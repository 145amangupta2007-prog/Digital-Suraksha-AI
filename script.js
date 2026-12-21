
const languageBtn = document.getElementById("languageBtn");
const intro = document.getElementById("intro");

let currentLanguage = "hi";

// Language Toggle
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

// Fake News Detection Elements
const checkNews = document.getElementById("checkNews");
const newsInput = document.getElementById("newsInput");
const newsLanguage = document.getElementById("newsLanguage");
const newsResult = document.getElementById("newsResult");

// Backend API URL
const API_URL = "https://ai-web-backend-qxoc.onrender.com/predict";

// Fake News Detection
checkNews.addEventListener("click", async function () {

  const news = newsInput.value.trim();

  if (news.length === 0) {
    newsResult.textContent = "Please enter news first. / पहले खबर लिखें।";
    return;
  }

  checkNews.disabled = true;
  checkNews.textContent = "⏳ Checking News...";
  newsResult.textContent = "AI is analyzing your news...";

  try {

    const response = await fetch(API_URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        news: news,
        language: newsLanguage.value
      })
    });

    if (!response.ok) {
      throw new Error("Server error: " + response.status);
    }

    const result = await response.json();

    const prediction = result.label || "Result unavailable";
    const confidence = result.confidence ?? "Not available";
    const message = result.message || "AI prediction completed.";

    newsResult.textContent =
      "🛡️ AI DETECTION RESULT\n\n" +
      "Prediction: " + prediction + "\n" +
      "Confidence: " + confidence + "\n\n" +
      message +
      "\n\n⚠️ AI prediction may not always be correct. Verify important news.";

  } catch (error) {

    newsResult.textContent =
      "❌ Detection Failed!\n\n" +
      "Server connection problem. Please try again later.";

  } finally {

    checkNews.disabled = false;
    checkNews.textContent = "🔍 Check News";

  }

});
