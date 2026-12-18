
const SCRIPT_URL = "https://script.google.com/macros/s/AKfycbwdvr5G4zUrGo3cXyT9-Kmie07A4weCWqjHvcnLpmGkkUVboC3WCx8iZXVnjk3xmz5o/exec";

// Send data to Google Apps Script
export async function sendToGoogleSheets(data) {
  if (!SCRIPT_URL) {
    throw new Error('Google Apps Script URL is missing in .env');
  }

  const response = await fetch(SCRIPT_URL, {
    method: 'POST',
    headers: {
      'Content-Type': 'text/plain;charset=utf-8',
    },
    body: JSON.stringify(data),
  });

  if (!response.ok) {
    throw new Error('Unable to connect to Google Sheets');
  }

  return response.json();
}

// Start a new game
export async function startGame(date, playerName, password) {
  return sendToGoogleSheets({
    action: 'startSession',
    date,
    playerName,
    password,
  });
}

// Save password, PIN or OTP guess
export async function saveStage(date, playerName, stage, value) {
  return sendToGoogleSheets({
    action: 'saveStage',
    date,
    playerName,
    stage,
    value,
  });
}

// Save game question answer
export async function submitGameAnswer(
  date,
  playerName,
  questionId,
  question,
  answer
) {
  return sendToGoogleSheets({
    action: 'submitAnswer',
    date,
    playerName,
    questionId,
    question,
    answer,
  });
}

// Get WIN / LOSE result
export async function getGameResult(date, playerName) {
  if (!SCRIPT_URL) {
    throw new Error('Google Apps Script URL is missing in .env');
  }

  const params = new URLSearchParams({
    action: 'getResult',
    date,
    playerName,
  });

  const response = await fetch(`${SCRIPT_URL}?${params.toString()}`);

  if (!response.ok) {
    throw new Error('Unable to fetch game result');
  }

  return response.json();
}
