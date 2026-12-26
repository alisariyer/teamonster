/* ================================
   01. DOM ELEMENTS
   ================================ */

const teamForm = document.getElementById("team-form");

const participantNames = document.getElementById("participant-names");

const participantCount = document.getElementById("participant-count");

const teamCount = document.getElementById("team-count");

const removeDuplicates = document.getElementById("remove-duplicates");

const generateTeams = document.getElementById("generate-teams");

const shuffleAgain = document.getElementById("shuffle-again");

const teamResults = document.getElementById("team-results");

const teamStatus = document.getElementById("team-status");

const copyResults = document.getElementById("copy-results");

/* ================================
   02. FUNCTIONS
   ================================ */

function getParticipants(rawText) {
  const lines = rawText.split("\n");

  const trimmedNames = lines.map(function (line) {
    return line.trim();
  });

  const participants = trimmedNames.filter(function (name) {
    return name.length !== 0;
  });

  return participants;
}

function getCurrentParticipants() {
  const participants = getParticipants(participantNames.value);

  if (!removeDuplicates.checked) {
    return participants;
  }

  return Array.from(new Set(participants));
}

function updateParticipantCount() {
  const participants = getCurrentParticipants();

  const count = participants.length;

  const label = count === 1 ? "name" : "names";

  participantCount.textContent = `${count} ${label}`;
}

/* ================================
   03. EVENT LISTENERS
   ================================ */

teamForm.addEventListener("submit", function (event) {
  event.preventDefault();
});

participantNames.addEventListener("input", updateParticipantCount);

removeDuplicates.addEventListener("change", updateParticipantCount);

/* ================================
   04. INITIALIZATION
   ================================ */

updateParticipantCount();
