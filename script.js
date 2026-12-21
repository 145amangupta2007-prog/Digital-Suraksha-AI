
const languageBtn = document.getElementById("languageBtn");
const intro = document.getElementById("intro");

let currentLanguage = "hi";

// Hindi / English toggle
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

// Fake News Detector
const checkNews = document.getElementById("checkNews");
const newsInput = document.getElementById("newsInput");
const newsLanguage = document.getElementById("newsLanguage");
const newsResult = document.getElementById("newsResult");

checkNews.addEventListener("click", async function () {
  const news = newsInput.value.trim();

  if (!news) {
    newsResult.textContent = "कृपया पहले कोई खबर लिखें।";
    return;
  }

  checkNews.disabled = true;
  checkNews.textContent = "Checking...";
  newsResult.textContent = "AI खबर की जाँच कर रहा है...";

  try {
    const response = await fetch(
      "https://ai-web-backend-qxoc.onrender.com/predict",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          news: news,
          language: newsLanguage.value
        })
      }
    );

    if (!response.ok) {
      throw new Error("Server error: " + response.status);
    }

    const result = await response.json();

    newsResult.textContent =
      "AI Prediction: " + (result.label || "Result unavailable") +
      "\nConfidence: " + (result.confidence ?? "Not available") +
      "\n" + (result.message || "यह केवल AI का अनुमान है।");

  } catch (error) {
    newsResult.textContent =
      "जाँच नहीं हो सकी। कृपया दोबारा कोशिश करें।";
  } finally {
    checkNews.disabled = false;
    checkNews.textContent = "🔍 Check News";
  }
});
