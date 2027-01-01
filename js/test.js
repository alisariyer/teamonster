/* ================================
   01. TEST HELPERS
   ================================ */

function validateTeams(participants, teams, teamCount) {
  // 1. Check team count
  if (teamCount !== teams.length) {
    return false;
  }

  // 2. Check team size balance

  const teamSizes = teams.map((team) => team.length);

  const maxSize = Math.max(...teamSizes);
  const minSize = Math.min(...teamSizes);

  if (maxSize - minSize > 1) {
    return false;
  }

  // 3. Check participant count
  const distributed = teams.flat();

  if (participants.length !== distributed.length) {
    return false;
  }

  // 4. Check participant names
  const sortedOriginal = [...participants].sort();
  const sortedDistributed = distributed.sort();

  return sortedOriginal.every(
    (participant, i) => participant === sortedDistributed[i],
  );
}

/* ================================
   02. SHUFFLE PARTICIPANTS
   ================================ */

/* ================================
   03. DISTRIBUTE PARTICIPANTS
   ================================ */

/* ================================
   TEAM DISTRIBUTION TESTS
   ================================ */

for (let total = 2; total <= 30; total++) {
  const participants = [];

  for (let i = 0; i < total; i++) {
    participants.push(`Participant ${i + 1}`);
  }

  for (let count = 2; count <= total; count++) {
    const shuffled = shuffleParticipants(participants);

    const teams = distributeParticipants(shuffled, count);
    console.assert(
      validateTeams(participants, teams, count),
      `Failed: ${total} participants, ${count} teams`,
    );
  }
}

/* ================================
   04. CREATE TEAM CARD
   ================================ */

/* ================================
   05. RENDER TEAMS
   ================================ */
