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
   02. APPLICATION STATE
   ================================ */

let currentTeams = [];

/* ================================
   03. FUNCTIONS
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

function getValidationError(total, teams) {
  if (total < 2) {
    return "Enter at least two names!";
  }

  if (!Number.isInteger(teams)) {
    return "Enter a whole number!";
  }

  if (teams < 2) {
    return "Choose at least two teams!";
  }

  if (teams > total) {
    return "Too many teams for this list!";
  }

  return null;
}

function showStatus(message = "", isError = false) {
  teamStatus.classList.toggle("is-error", isError);

  teamStatus.textContent = message;
}

function getRandomIndex(length) {
  if (length === 0) return null;

  return Math.floor(Math.random() * length);
}

function shuffleParticipants(participants) {
  const copy = [...participants];

  for (let i = copy.length - 1; i > 0; i--) {
    const j = getRandomIndex(i + 1);

    const temp = copy[j];
    copy[j] = copy[i];
    copy[i] = temp;
  }

  return copy;
}

function distributeParticipants(participants, teamCount) {
  const teams = [];

  for (let i = 0; i < teamCount; i++) {
    teams.push([]);
  }

  for (let i = 0; i < participants.length; i++) {
    teams[i % teamCount].push(participants[i]);
  }

  return teams;
}

function createTeamCard(team, index) {
  const card = document.createElement("section");
  card.classList.add("team-card");

  const title = document.createElement("h3");
  title.classList.add("team-title");
  title.textContent = `Team ${index + 1}`;

  const list = document.createElement("ul");
  list.classList.add("team-members");

  for (const name of team) {
    const listItem = document.createElement("li");
    listItem.textContent = name;
    list.append(listItem);
  }

  card.append(title, list);

  return card;
}

function renderTeams(teams) {
  const cards = teams.map(createTeamCard);

  teamResults.replaceChildren(...cards);
}

function showEmptyState() {
  const message = document.createElement("p");

  message.classList.add("empty-state");

  message.textContent = "Your teams will appear here.";

  teamResults.replaceChildren(message);
}

function setTeams(teams) {
  currentTeams = teams;

  shuffleAgain.disabled = currentTeams.length === 0;

  if (shuffleAgain.disabled) {
    showEmptyState();
    return;
  }

  renderTeams(currentTeams);
}

function buildTeams(participants, count) {
  const shuffled = shuffleParticipants(participants);

  return distributeParticipants(shuffled, count);
}

function reshuffleTeams() {
  if (currentTeams.length === 0) {
    return;
  }

  const participants = currentTeams.flat();

  const count = currentTeams.length;

  const teams = buildTeams(participants, count);

  setTeams(teams);

  showStatus("Teams reshuffled.");
}

/* ================================
   04. EVENT LISTENERS
   ================================ */

teamForm.addEventListener("submit", function (event) {
  event.preventDefault();

  const participants = getCurrentParticipants();

  const count = teamCount.valueAsNumber;

  const error = getValidationError(participants.length, count);

  if (error !== null) {
    showStatus(error, true);
    return;
  }

  const teams = buildTeams(participants, count);

  setTeams(teams);

  showStatus(`${currentTeams.length} teams created.`);
});

participantNames.addEventListener("input", updateParticipantCount);

removeDuplicates.addEventListener("change", updateParticipantCount);

teamForm.addEventListener("input", function () {
  showStatus();

  if (currentTeams.length > 0) {
    setTeams([]);
  }
});

shuffleAgain.addEventListener("click", reshuffleTeams);

/* ================================
   05. INITIALIZATION
   ================================ */

updateParticipantCount();
