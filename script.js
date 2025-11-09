function login() {
  const user = document.getElementById('username').value;
  const pass = document.getElementById('password').value;

  if (user === "admin" && pass === "1234") {
    document.getElementById('login-screen').classList.remove('active');
    document.getElementById('dashboard').classList.add('active');
  } else {
    alert("Usuario o contraseña incorrectos.");
  }
}

function logout() {
  document.getElementById('dashboard').classList.remove('active');
  document.getElementById('login-screen').classList.add('active');
}

function toggleLight() {
  const lights = document.getElementById('lightSwitch').checked;
  alert(lights ? "Luces encendidas 💡" : "Luces apagadas 🌑");
}

function updateTemp(value) {
  document.getElementById('tempValue').innerText = value + "°C";
}

function updateCurtains() {
  const state = document.getElementById('curtainControl').value;
  alert("Cortinas " + state);
}

function makeReservation() {
  const type = document.getElementById('serviceType').value;
  const date = document.getElementById('reservationDate').value;
  if (!date) return alert("Selecciona una fecha.");

  const li = document.createElement('li');
  li.textContent = `Reservado ${type} para el ${date}`;
  document.getElementById('reservationList').appendChild(li);

  alert("✅ Reservación realizada con éxito");
}

// ====== CHATBOT ======
function toggleChat() {
  const chatBody = document.getElementById('chat-body');
  chatBody.classList.toggle('active');
}

function handleKeyPress(e) {
  if (e.key === 'Enter') sendMessage();
}

function sendMessage() {
  const input = document.getElementById('userInput');
  const msg = input.value.trim();
  if (!msg) return;

  appendMessage(msg, 'user');
  input.value = '';

  setTimeout(() => {
    const response = getBotResponse(msg.toLowerCase());
    appendMessage(response, 'bot');
  }, 600);
}

function appendMessage(text, sender) {
  const msgContainer = document.getElementById('chat-messages');
  const msgElement = document.createElement('p');
  msgElement.className = sender === 'bot' ? 'bot-msg' : 'user-msg';
  msgElement.textContent = text;
  msgContainer.appendChild(msgElement);
  msgContainer.scrollTop = msgContainer.scrollHeight;
}

function getBotResponse(input) {
  if (input.includes("luces")) return "💡 He ajustado las luces según tu preferencia.";
  if (input.includes("temperatura")) return "🌡️ La temperatura se ha fijado a 22°C.";
  if (input.includes("cortinas")) return "🪟 He cerrado las cortinas para mayor privacidad.";
  if (input.includes("spa")) return "💆 Puedes reservar el spa desde la sección de reservaciones.";
  if (input.includes("restaurante")) return "🍽️ El restaurante se encuentra en la torre este y está disponible en estos horarios:     Desayunos 7:00 a.m. - 11:30 a.m.   Almuerzo 12:30 p.m. - 2:30 p.m.         Cena 5:30 p.m. - 9:00 p.m. ";
  if (input.includes("check-out")) return "🕒 El check-out es a las 12 PM.";
  if (input.includes("transporte")) return "🚗 Podemos agendarte transporte al aeropuerto cuando gustes.";
  if (input.includes("hola") || input.includes("buenas")) return "👋 ¡Hola! ¿Cómo puedo asistirte hoy?";
  return "🤖 Lo siento, no entendí. Prueba con 'luces', 'spa', 'check-out' o 'transporte'.";
}


