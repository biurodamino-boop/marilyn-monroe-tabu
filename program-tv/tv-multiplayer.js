// Zero Presji Show – niezależna warstwa synchronizacji Programu TV 2.0.
// Nie korzysta z activeGameId ani room.roundData zwykłych gier.
export async function persistTvRoom(context, tvState) {
  const state = context.getState();
  const room = context.getRoom();
  if (!room || !room.code) return false;
  if (room.localOnly || !context.commitTvState) {
    const nextRoom = { ...room, tvState, updatedAt: Date.now() };
    state.mpRoomData = nextRoom;
    await context.patchRoomState(room.code, { tvState });
    return !state.lastRoomSyncError;
  }
  const latest = await context.commitTvState(room.code, tvState);
  if (latest?.tvState) {
    state.mpRoomData = latest;
    state.tvState = latest.tvState;
  }
  return !state.lastRoomSyncError;
}

export function tvPlayerSlot(session) {
  if (!session) return -1;
  return Number(session.teamIdx) * 2 + (session.slot === "B" ? 1 : 0);
}

export function tvPlayerName(room, slotIndex) {
  const team = room?.teams?.[Math.floor(slotIndex / 2)];
  const slot = slotIndex % 2 === 0 ? "A" : "B";
  const value = team?.players?.[slot];
  return typeof value === "string" ? value : value?.name || `${team?.name || "Gracz"} (${slot})`;
}

export function tvJoinedPlayers(room) {
  const players = [];
  (room?.teams || []).forEach((team, teamIdx) => {
    ["A", "B"].forEach((slot) => {
      const raw = team.players?.[slot];
      const name = typeof raw === "string" ? raw : raw?.name;
      if (name) players.push({ name, teamIdx, slot, slotIndex: teamIdx * 2 + (slot === "B" ? 1 : 0) });
    });
  });
  return players;
}
