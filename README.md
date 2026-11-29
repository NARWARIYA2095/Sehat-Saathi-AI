🏥 SEHAT SAATHI AI
Your Voice-First AI Healthcare Companion
Making Healthcare Accessible to Everyone
🌍 About Our Project
SEHAT SAATHI AI is a multilingual, voice-first AI healthcare platform designed for everyone, especially women, children, elderly people and rural communities.
❗ Problem Statement
Many people face difficulties accessing healthcare information, understanding symptoms, finding hospitals, managing medicines and receiving healthcare guidance in their own language.
💡 Our Solution
An AI-powered healthcare companion that provides simple health education, voice assistance, diet and exercise guidance, hospital support and digital healthcare services.
🚀 Key Features
1. AI Health Assistant
AI Symptom Checker
Hindi and English Voice Assistant
Multilingual Health Guidance
2. Diet & Fitness
Personalized Diet Guidance
Exercise and Yoga Suggestions
Healthy Daily Routine
3. Women & Child Healthcare
Pregnancy Care
Period Health Guidance
Baby Growth Information
Vaccination Reminders
4. Smart Hospital Services
QR-Based OPD Token System
Hospital Finder
Doctor Appointment Support
Online Consultation Support
5. Digital Healthcare
Digital Health Records
Medicine Reminders
Medical Report Explainer
Family Health Records
6. Emergency Support
Emergency SOS
Ambulance Assistance
Blood Donor Finder
Senior Citizen Care
7. Government Healthcare
Ayushman Bharat Information
ABHA Guidance
Government Health Schemes
Health Insurance Guidance
8. Smart Features
Disease Prevention Education
Mental Wellness Guidance
Health Reminders
Privacy and Consent
👥 Target Users
Children
Women
Elderly People
Rural Communities
General Public
🎯 Our Mission
To make healthcare guidance accessible, understandable and affordable for everyone through AI and voice technology.
🔐 Safety & Privacy
The platform provides general healthcare education and does not replace professional medical advice or emergency services. Personal health information will be handled with user consent and appropriate security.
🛠️ Technology
AI and Natural Language Processing
Voice Recognition
Mobile-Friendly Interface
Docker
📌 Project Status
Currently under development.
🔮 Future Scope
Advanced AI Healthcare Assistant
Hospital and Government Service Integrations
Real-Time OPD Token Support
Personalized Health Guidance
🏆 Built For
Scaler x Wispr Flow Voice-First Hackathon<!-- Photo + Text Chat -->
<div style="padding:20px; background:#fff; border-radius:15px; margin:20px;">
<h3>📸 Photo ya Text Bhejo</h3>
<input type="file" accept="image/*" capture="camera" id="photoInput">
<br><br>
<input type="text" id="userText" placeholder="Apni problem likho... jaise - mujhe bukhar hai" style="width:100%; padding:12px; border-radius:10px;">
<br><br>
<button onclick="sendToAI()" style="background:#ff6b35; color:white; padding:12px; width:100%; border:none; border-radius:10px;">AI Ko Bhejo</button>
<p id="aiReply"></p>
</div>

<script>
function sendToAI(){
  let text = document.getElementById('userText').value;
  let photo = document.getElementById('photoInput').files[0];
  if(photo){
    document.getElementById('aiReply').innerText = "Photo mil gayi! Isme " + photo.name + " dikh raha hai. Kripya photo saaf light me lo aur agar dard, khujli ya bukhar hai to paas ke doctor ko dikhao. Tumhari problem: " + text;
  } else {
    document.getElementById('aiReply').innerText = "Tumne likha: " + text + ". Iske liye aaram karo, paani piyo aur 2 din me theek na ho to doctor ko dikhao.";
  }
}
</script>