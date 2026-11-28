
// =====================================
// SEHAT SAATHI AI
// Healthcare Assistant
// =====================================

let currentLanguage = "hi";

const hindi = {
  welcome: "नमस्ते! मैं सेहत साथी AI हूँ। आपकी सेहत का ध्यान रखने में आपकी मदद करूँगा।",
  listening: "मैं सुन रहा हूँ। कृपया बोलिए।",
  notSupported: "आपके ब्राउज़र में Voice सुविधा उपलब्ध नहीं है।",
  error: "माफ कीजिए, दोबारा कोशिश करें।"
};

const english = {
  welcome: "Hello! I am Sehat Saathi AI. I am here to help you with your health.",
  listening: "I am listening. Please speak.",
  notSupported: "Voice feature is not supported in your browser.",
  error: "Sorry, please try again."
};

// Language Change
document.getElementById("languageBtn").addEventListener("click", function () {
  currentLanguage = currentLanguage === "hi" ? "en" : "hi";

  this.innerText = currentLanguage === "hi" ? "English" : "हिंदी";

  document.getElementById("welcomeTitle").innerText =
    currentLanguage === "hi" ? "सेहत साथी AI में आपका स्वागत है" : "Welcome to Sehat Saathi AI";

  document.getElementById("welcomeText").innerText =
    currentLanguage === "hi" ? hindi.welcome : english.welcome;
});

// Feature System
function openFeature(feature) {
  const output = document.getElementById("featureOutput");

  const features = {

    symptoms: {
      hi: "लक्षण जाँच: अपने लक्षण लिखें। जैसे बुखार, खाँसी, सिरदर्द या पेट दर्द। AI आपको सामान्य स्वास्थ्य जानकारी और डॉक्टर से मिलने की सलाह देगा।",
      en: "Symptom Checker: Enter your symptoms such as fever, cough, headache or stomach pain. Get general health guidance and advice on consulting a doctor."
    },

    diet: {
      hi: "डाइट और फिटनेस प्लान: अपनी उम्र, वजन और स्वास्थ्य लक्ष्य के अनुसार संतुलित भोजन और सुरक्षित व्यायाम की जानकारी प्राप्त करें।",
      en: "Diet and Fitness Planner: Get balanced food suggestions and safe exercise guidance based on your age, weight and health goals."
    },

    women: {
      hi: "महिला एवं बाल स्वास्थ्य: पीरियड्स, गर्भावस्था, पोषण, बच्चों की देखभाल और टीकाकरण की जानकारी प्राप्त करें।",
      en: "Women and Child Care: Learn about periods, pregnancy, nutrition, child care and vaccination."
    },

    hospital: {
      hi: "स्मार्ट हॉस्पिटल: अस्पताल की जानकारी, QR कोड स्कैन, OPD और टोकन प्रक्रिया की जानकारी प्राप्त करें।",
      en: "Smart Hospital: Get hospital information, QR scanning, OPD and token booking guidance."
    },

    medicine: {
      hi: "दवाई रिमाइंडर: अपनी दवाई का नाम और समय लिखकर दवाई लेने का रिमाइंडर सेट करने की सुविधा।",
      en: "Medicine Reminder: Set reminders for your medicines by entering medicine name and time."
    },

    emergency: {
      hi: "इमरजेंसी सहायता: गंभीर परेशानी में तुरंत 112 पर कॉल करें या नजदीकी अस्पताल जाएँ।",
      en: "Emergency Help: For serious emergencies, call 112 or visit the nearest hospital immediately."
    },

    schemes: {
      hi: "सरकारी स्वास्थ्य योजनाएँ: आयुष्मान भारत, जननी सुरक्षा योजना और अन्य स्वास्थ्य योजनाओं की जानकारी प्राप्त करें।",
      en: "Government Health Schemes: Learn about Ayushman Bharat, Janani Suraksha Yojana and other health schemes."
    }
  };

  const selected = features[feature];

  if (selected) {
    output.innerHTML = `
      <h2>${featureTitle(feature)}</h2>
      <p>${selected[currentLanguage]}</p>
    `;
    output.scrollIntoView({ behavior: "smooth", block: "nearest" });
  }
}

function featureTitle(feature) {
  const titles = {
    symptoms: ["लक्षण जाँच", "Symptom Checker"],
    diet: ["डाइट और फिटनेस", "Diet and Fitness"],
    women: ["महिला एवं बाल स्वास्थ्य", "Women and Child Care"],
    hospital: ["स्मार्ट हॉस्पिटल", "Smart Hospital"],
    medicine: ["दवाई रिमाइंडर", "Medicine Reminder"],
    emergency: ["इमरजेंसी सहायता", "Emergency Help"],
    schemes: ["सरकारी स्वास्थ्य योजनाएँ", "Government Health Schemes"]
  };

  return titles[feature][currentLanguage === "hi" ? 0 : 1];
}

// Voice Assistant
document.getElementById("voiceBtn").addEventListener("click", function () {

  const SpeechRecognition =
    window.SpeechRecognition || window.webkitSpeechRecognition;

  if (!SpeechRecognition) {
    document.getElementById("voiceStatus").innerText =
      hindi.notSupported;
    return;
  }

  const recognition = new SpeechRecognition();

  recognition.lang = currentLanguage === "hi" ? "hi-IN" : "en-IN";
  recognition.continuous = false;
  recognition.interimResults = false;

  document.getElementById("voiceStatus").innerText =
    currentLanguage === "hi" ? hindi.listening : english.listening;

  recognition.start();

  recognition.onresult = function (event) {
    const speech = event.results[0][0].transcript;

    document.getElementById("voiceStatus").innerText = speech;

    speakResponse(speech);
  };

  recognition.onerror = function () {
    document.getElementById("voiceStatus").innerText =
      currentLanguage === "hi" ? hindi.error : english.error;
  };
});

// Voice Response
function speakResponse(message) {
  const speech = new SpeechSynthesisUtterance(message);

  speech.lang = currentLanguage === "hi" ? "hi-IN" : "en-IN";

  window.speechSynthesis.cancel();
  window.speechSynthesis.speak(speech);
}

// Welcome Message
document.addEventListener("DOMContentLoaded", function () {
  document.getElementById("welcomeText").innerText =
    currentLanguage === "hi" ? hindi.welcome : english.welcome;
});

console.log("SEHAT SAATHI AI loaded successfully!");
