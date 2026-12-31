import { persistTvRoom, tvPlayerName, tvPlayerSlot, tvJoinedPlayers } from "./tv-multiplayer.js";

const GAME_META = {
  marilyn: { name: "Marilyn Monroe", icon: "💋" },
  spy: { name: "Gra w Szpiega", icon: "🕵️" },
  gra_na_p: { name: "Gra na P", icon: "🅿️" },
  rewolwer: { name: "Rewolwer", icon: "🔫" },
  "9_5s": { name: "9,5 sekundy", icon: "⏱️" },
  ankietowani: { name: "Ankietowani", icon: "📊" }
};

const clone = (value) => JSON.parse(JSON.stringify(value));
const normalize = (value) => String(value || "").toLocaleLowerCase("pl-PL").normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/ł/g, "l").replace(/[^a-z0-9]+/g, " ").trim().replace(/\s+/g, " ");
const shuffle = (items) => {
  const copy = [...(items || [])];
  for (let i = copy.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [copy[i], copy[j]] = [copy[j], copy[i]]; }
  return copy;
};
const cycleInfo = (turnIdx, teamCount) => {
  const n = Math.max(2, teamCount);
  const cycle = Math.floor(turnIdx / n);
  const clueSlot = cycle % 2 === 0 ? "A" : "B";
  return { teamIdx: turnIdx % n, clueSlot, guessSlot: clueSlot === "A" ? "B" : "A", turnNum: turnIdx + 1, total: n * 4 };
};

export function createTvEngine(context) {
  let timer = null;
  let saveQueue = Promise.resolve();

  const state = () => context.getState();
  const room = () => context.getRoom();
  const tv = () => state().tvState;
  const comp = () => tv()?.competition || null;
  const deck = () => context.getDeck() || {};
  const teams = () => tv()?.teams || room()?.teams || [];
  const playerCount = () => tv()?.pairCount || teams().length || 2;

  function draw(gameId) {
    const list = deck()[gameId] || [];
    if (!list.length) return null;
    const used = tv().tvUsedCards?.[gameId] || [];
    let available = list.map((_, i) => i).filter((i) => !used.includes(i));
    if (!available.length) available = list.map((_, i) => i);
    const index = available[Math.floor(Math.random() * available.length)];
    tv().tvUsedCards ||= {};
    tv().tvUsedCards[gameId] = [...(used.filter((i) => i < list.length)), index];
    return clone(list[index]);
  }

  function drawQuestion() {
    const list = deck().spyQuestions || [];
    return list.length ? clone(list[Math.floor(Math.random() * list.length)]) : "Co najbardziej kojarzy ci się z tym miejscem?";
  }

  function makeCompetition(gameId) {
    const n = playerCount();
    const card = draw(gameId);
    if (!card) throw new Error(`Pula gry ${gameId} jest pusta.`);
    const totalPlayers = n * 2;
    if (gameId === "marilyn" || gameId === "gra_na_p") {
      return { gameId, phase: "running", turnIdx: 0, secondsLeft: 60, card, cardSeq: 0, pending: [], scores: Array(n).fill(0), lastAction: "", startedAt: Date.now() };
    }
    if (gameId === "spy") {
      const spyCount = n >= 4 ? 2 : 1;
      const spySlots = shuffle(Array.from({ length: totalPlayers }, (_, i) => i)).slice(0, spyCount);
      const questions = Array.from({ length: totalPlayers * 2 }, drawQuestion);
      return { gameId, phase: "reveal", turnIdx: 0, locationRound: 1, location: card.location, spySlots, questions, questionRound: 1, questionTurnIdx: 0, claim: null, votes: {}, scores: Array(n).fill(0), result: "", startedAt: Date.now() };
    }
    if (gameId === "rewolwer") {
      return { gameId, phase: "playing", card, attempts: 0, solved: 0, targetSolved: n * 2, scores: Array(n).fill(0), activeTeamIdx: 0, clueSlot: "A", guessSlot: "B", lastResult: "", startedAt: Date.now() };
    }
    if (gameId === "9_5s") {
      return { gameId, phase: "running", turnIdx: 0, secondsLeft: 9.5, card, claimedCount: 0, votes: {}, scores: Array(n).fill(0), result: "", startedAt: Date.now() };
    }
    if (gameId === "ankietowani") {
      return { gameId, phase: "playing", turnIdx: 0, card, answers: (card.answers || []).map((a, i) => ({ ...a, id: i, revealed: false, byTeam: null })), scores: Array(n).fill(0), lastAnswer: "", lastFeedback: "", startedAt: Date.now() };
    }
    throw new Error("Nieobsługiwana konkurencja Programu TV.");
  }

  async function save(refresh = true) {
    const snapshot = tv() ? clone(tv()) : null;
    saveQueue = saveQueue.catch(() => {}).then(async () => {
      if (snapshot) await persistTvRoom(context, snapshot);
    });
    await saveQueue;
    if (refresh) context.refresh?.();
  }

  function stopTimer() { if (timer) clearInterval(timer); timer = null; }
  function startTimer() {
    stopTimer();
    const current = comp();
    if (!current || !["running"].includes(current.phase) || !["marilyn", "gra_na_p", "9_5s"].includes(current.gameId)) return;
    timer = setInterval(async () => {
      if (state().screen !== "tv_show" || state().tvRoomRole === "participant" || !comp() || comp().phase !== "running") { stopTimer(); return; }
      const c = comp();
      c.secondsLeft = Math.max(0, Number(c.secondsLeft || 0) - 1);
      if (c.secondsLeft === 0) {
        c.phase = c.gameId === "9_5s" ? "declaration" : "review";
        c.votes = {};
        context.playTone?.(220, 0.22, "sawtooth");
        stopTimer();
      }
      await save();
    }, current.gameId === "9_5s" ? 500 : 1000);
  }

  async function startCompetition() {
    const s = tv();
    if (!s || !["host", "local"].includes(state().tvRoomRole) || s.stage !== "game" || s.competitionStatus === "active") return;
    if (state().tvRoomRole === "local") {
      alert("Program TV 2.0 uruchamia niezależne konkurencje w trybie Host + telefony. Najpierw kliknij „Uruchom multiplayer (Host)” i dołącz uczestników.");
      return;
    }
    const currentRoom = room();
    if (!currentRoom || (!currentRoom.localOnly && state().tvRoomRole !== "host")) return;
    const selected = s.lineup?.[s.gameIndex];
    if (!selected || !GAME_META[selected.id]) throw new Error("Nie znaleziono konkurencji w harmonogramie Programu TV.");
    if (!(deck()[selected.id] || []).length) throw new Error(`Baza gry „${selected.name}” jest pusta. Sprawdź database.js.`);
    if (!currentRoom.localOnly && tvJoinedCount(currentRoom) < 2) { alert("Do Programu TV musi dołączyć co najmniej 2 uczestników."); return; }
    s.competition = makeCompetition(selected.id);
    if (selected.id !== "9_5s") context.playGameIntro?.(selected.id);
    s.competitionStatus = "active";
    s.hostComment = `Startujemy z konkurencją: ${selected.name}!`;
    context.playTone?.(520, 0.12); setTimeout(() => context.playTone?.(760, 0.15), 140);
    await save();
    startTimer();
  }

  function tvJoinedCount(r) { return tvJoinedPlayers(r).length; }

  async function reviewAnswer(id, accept) {
    const c = comp(); if (!c || !["marilyn", "gra_na_p"].includes(c.gameId)) return;
    const item = c.pending.find((p) => p.id === id && p.status === "pending");
    if (!item) return;
    item.status = accept ? "accepted" : "rejected";
    if (accept) c.scores[item.teamIdx] = (c.scores[item.teamIdx] || 0) + item.delta;
    await save();
  }

  async function nextTurn() {
    const c = comp(); if (!c) return;
    if (["marilyn", "gra_na_p"].includes(c.gameId)) {
      c.turnIdx += 1;
      if (c.turnIdx >= playerCount() * 4) return completeCompetition();
      c.card = draw(c.gameId);
      c.cardSeq = submittedSeq + 1; c.secondsLeft = 60; c.phase = "running"; c.pending = []; c.lastAction = ""; startTimer();
      if (c.gameId !== "9_5s" && Math.random() < 0.3) context.playComment?.();
    } else if (c.gameId === "spy") {
      if (c.phase === "resolved") {
        if (c.locationRound >= playerCount() * 2) return completeCompetition();
        c.locationRound += 1; c.card = draw("spy");
        c.location = c.card.location;
        const n = playerCount() * 2; c.spySlots = shuffle(Array.from({ length: n }, (_, i) => i)).slice(0, n >= 8 ? 2 : 1);
        c.questions = Array.from({ length: n * 2 }, drawQuestion); c.questionRound = 1; c.questionTurnIdx = 0; c.claim = null; c.votes = {}; c.phase = "reveal"; c.result = "";
      }
    } else if (c.gameId === "rewolwer") {
      if (c.phase === "finished") return completeCompetition();
      c.card = draw("rewolwer"); c.attempts = 0; c.solved = 0; c.lastResult = ""; c.phase = "playing";
    } else if (c.gameId === "9_5s") {
      if (c.turnIdx >= playerCount() * 4 - 1) return completeCompetition();
      c.turnIdx += 1; c.card = draw("9_5s"); c.secondsLeft = 9.5; c.claimedCount = 0; c.votes = {}; c.phase = "running"; c.result = ""; startTimer();
      // Rysiek nie komentuje podczas ani bezpośrednio po timerze 9,5 sekundy.
    } else if (c.gameId === "ankietowani") {
      if (c.turnIdx >= playerCount() * 4 - 1) return completeCompetition();
      c.turnIdx += 1; c.card = draw("ankietowani"); c.answers = (c.card.answers || []).map((a, i) => ({ ...a, id: i, revealed: false, byTeam: null })); c.lastAnswer = ""; c.lastFeedback = "";
      if (Math.random() < 0.3) context.playComment?.();
    }
    await save();
  }

  async function castVote(session, vote) {
    const c = comp(); const r = room(); if (!c || !r || !["spy", "9_5s"].includes(c.gameId)) return;
    const slot = tvPlayerSlot(session);
    if (c.gameId === "spy") {
      if (c.phase !== "claim_vote" || !c.claim || slot === c.claim.slotIndex || Object.prototype.hasOwnProperty.call(c.votes || {}, String(slot))) return;
      c.votes ||= {}; c.votes[String(slot)] = vote;
    } else {
      if (c.phase !== "voting" || Object.prototype.hasOwnProperty.call(c.votes || {}, String(slot))) return;
      c.votes ||= {}; c.votes[String(slot)] = vote;
    }
    // Najpierw zapisujemy głos atomowo, a dopiero potem liczymy większość
    // na aktualnej mapie głosów pobranej z Firebase.
    await save(false);
    const latest = comp();
    if (!latest) return;
    if (latest.gameId === "spy" && latest.phase === "claim_vote") {
      const eligible = tvJoinedPlayers(room()).filter((p) => p.slotIndex !== latest.claim?.slotIndex).length;
      const yes = Object.values(latest.votes || {}).filter((v) => v === "yes").length;
      const no = Object.values(latest.votes || {}).filter((v) => v === "no").length;
      if (yes > eligible / 2 || no > eligible / 2 || Object.keys(latest.votes || {}).length >= eligible) await resolveSpyClaim();
    } else if (latest.gameId === "9_5s" && latest.phase === "voting") {
      const eligible = tvJoinedPlayers(room()).length;
      const yes = Object.values(latest.votes || {}).filter((v) => v === "yes").length;
      const no = Object.values(latest.votes || {}).filter((v) => v === "no").length;
      if (yes > eligible / 2 || no > eligible / 2 || Object.keys(latest.votes || {}).length >= eligible) {
        const accepted = yes > eligible / 2;
        const earned = accepted && Number(latest.claimedCount || 0) >= 2 ? Number(latest.claimedCount || 0) : 0;
        if (earned > 0) latest.scores[latest.turnIdx % playerCount()] += earned;
        latest.result = accepted ? (earned > 0 ? `Odpowiedzi zaakceptowane: +${earned} pkt.` : "Głosy zaakceptowały odpowiedzi, ale wymagane są minimum 2. 0 pkt.") : "Odpowiedzi odrzucone – brak punktów.";
        latest.phase = "resolved";
        await save(false);
      }
    }
    context.refresh?.();
  }

  async function resolveSpyClaim() {
    const c = comp(); const r = room(); if (!c?.claim || !r) return;
    const eligible = tvJoinedPlayers(r).filter((p) => p.slotIndex !== c.claim.slotIndex).length;
    const yes = Object.values(c.votes || {}).filter((v) => v === "yes").length;
    const accepted = yes > eligible / 2;
    let correct = false;
    if (c.claim.kind === "location") correct = normalize(c.claim.text) === normalize(c.location);
    if (c.claim.kind === "spy") correct = c.spySlots.some((idx) => normalize(tvPlayerName(r, idx)) === normalize(c.claim.text));
    if (accepted && correct) c.scores[c.claim.teamIdx] = (c.scores[c.claim.teamIdx] || 0) + 2;
    c.result = accepted ? (correct ? `Wskazanie prawidłowe! +2 pkt dla ${teams()[c.claim.teamIdx]?.name || "drużyny"}.` : "Głosowanie przyjęło odpowiedź, ale wskazanie było błędne. 0 pkt.") : "Większość odrzuciła wskazanie. 0 pkt.";
    c.phase = "resolved";
  }

  async function playerAction(session, action, payload = {}) {
    const c = comp(); const r = room(); if (!c || !r || state().tvRoomRole !== "participant") return;
    const slotIndex = tvPlayerSlot(session);
    const teamIdx = Number(session.teamIdx);
    const currentTurn = c.gameId === "marilyn" || c.gameId === "gra_na_p" || c.gameId === "9_5s" ? cycleInfo(c.turnIdx, playerCount()) : null;
    if (["hit", "pass"].includes(action) && ["marilyn", "gra_na_p"].includes(c.gameId) && c.phase === "running" && currentTurn?.teamIdx === teamIdx && currentTurn.clueSlot === session.slot) {
      c.pending ||= [];
      const submittedSeq = Number(c.cardSeq || 0);
      if (c.pending.some(p => p.teamIdx === teamIdx && p.playerName === session.name && p.cardSeq === submittedSeq)) return;
      c.pending.push({ id: `${Date.now()}_${Math.random().toString(36).slice(2, 8)}`, cardSeq: submittedSeq, teamIdx, teamName: teams()[teamIdx]?.name || `Drużyna ${teamIdx + 1}`, playerName: session.name, word: c.card.word, action, delta: action === "hit" ? 2 : -1, status: "pending" });
      c.lastAction = `${session.name}: ${action === "hit" ? "ZGADŁ" : "PASS"}`;
      // Każde zgłoszenie natychmiast odsłania następne hasło; zatwierdzanie hosta
      // rozlicza zapisane hasło w tle i nie zatrzymuje 60-sekundowej rundy.
      c.card = draw(c.gameId);
      c.cardSeq = submittedSeq + 1;
    } else if (action === "spy-reveal" && c.gameId === "spy" && c.phase === "reveal") {
      c.revealed ||= {}; c.revealed[String(slotIndex)] = true;
      const all = tvJoinedPlayers(r); if (all.every((p) => c.revealed?.[String(p.slotIndex)])) c.phase = "questions";
    } else if (action === "spy-answered" && c.gameId === "spy" && c.phase === "questions") {
      const total = playerCount() * 2;
      if (slotIndex !== c.questionTurnIdx) return;
      c.questionTurnIdx += 1;
      if (c.questionTurnIdx >= total) {
        if (c.questionRound === 1) { c.questionRound = 2; c.questionTurnIdx = 0; }
        else c.phase = "claim";
      }
    } else if (action === "spy-claim-open" && c.gameId === "spy" && ["reveal", "questions", "claim"].includes(c.phase) && !c.claim) {
      c.phase = "claim";
    } else if (action === "spy-claim" && c.gameId === "spy" && ["reveal", "questions", "claim"].includes(c.phase) && !c.claim) {
      const isSpy = c.spySlots.includes(slotIndex);
      const kind = isSpy ? "location" : "spy";
      const text = String(payload.text || "").trim();
      if (!text) return;
      c.claim = { slotIndex, teamIdx, name: session.name, kind, text };
      c.votes = {}; c.phase = "claim_vote";
    } else if (action === "spy-vote") {
      await castVote(session, payload.vote);
      return;
    } else if ((action === "rewolwer-hit" || action === "rewolwer-miss") && c.gameId === "rewolwer" && c.phase === "playing") {
      const n = playerCount();
      const activeTeam = Number(c.activeTeamIdx || 0);
      const clueSlot = c.clueSlot || "A";
      const guessSlot = c.guessSlot || (clueSlot === "A" ? "B" : "A");
      if (teamIdx !== activeTeam || session.slot !== guessSlot) return;
      const wasHit = action === "rewolwer-hit";
      c.attempts = Number(c.attempts || 0) + 1;
      if (wasHit) {
        c.solved = Number(c.solved || 0) + 1;
        c.scores[teamIdx] = (c.scores[teamIdx] || 0) + 2;
        c.lastResult = `${teams()[teamIdx]?.name || `Drużyna ${teamIdx + 1}`} odgadła hasło: +2 pkt. Nowe hasło i zamiana ról.`;
        if (c.solved >= c.targetSolved) c.phase = "finished";
        else {
          c.card = draw("rewolwer");
          c.clueSlot = guessSlot;
          c.guessSlot = clueSlot;
          c.activeTeamIdx = teamIdx;
        }
      } else {
        c.activeTeamIdx = (activeTeam + 1) % n;
        c.lastResult = `${teams()[teamIdx]?.name || `Drużyna ${teamIdx + 1}`} nie odgadła. Teraz podpowiada ${teams()[c.activeTeamIdx]?.name || `Drużyna ${c.activeTeamIdx + 1}`} — nadal to samo hasło.`;
      }
    } else if (action === "95-plus" && c.gameId === "9_5s" && c.phase === "declaration" && currentTurn?.teamIdx === teamIdx && currentTurn.clueSlot === session.slot) {
      c.claimedCount = Math.max(0, Number(c.claimedCount || 0) + 1);
    } else if (action === "95-minus" && c.gameId === "9_5s" && c.phase === "declaration" && currentTurn?.teamIdx === teamIdx && currentTurn.clueSlot === session.slot) {
      c.claimedCount = Math.max(0, Number(c.claimedCount || 0) - 1);
    } else if (action === "95-submit" && c.gameId === "9_5s" && c.phase === "declaration" && currentTurn?.teamIdx === teamIdx && currentTurn.clueSlot === session.slot) {
      c.phase = "voting"; c.secondsLeft = 0; c.votes = {};
    } else if (action === "95-vote") {
      await castVote(session, payload.vote); return;
    } else if (action === "survey-answer" && c.gameId === "ankietowani" && c.phase === "playing" && teamIdx === c.turnIdx % playerCount()) {
      const input = normalize(payload.text);
      if (!input) return;
      const match = c.answers.find((a) => !a.revealed && [a.label, ...(a.aliases || [])].some((v) => normalize(v) === input || (normalize(v).length >= 4 && input.split(" ").includes(normalize(v)))));
      c.lastAnswer = String(payload.text).trim();
      if (match) {
        match.revealed = true; match.byTeam = teamIdx;
        const rank = c.answers.filter((a) => a.revealed).length;
        const points = [6, 4, 2, 1][rank - 1] || 0;
        c.scores[teamIdx] += points; c.lastFeedback = `Trafienie! ${match.label} • +${points} pkt.`;
      } else c.lastFeedback = "Nie ma tej odpowiedzi na liście. 0 pkt.";
      c.phase = "resolved";
    }
    await save();
  }

  async function completeCompetition() {
    stopTimer();
    const s = tv(); const c = comp(); if (!s || !c) return;
    c.phase = "completed";
    s.teams = (s.teams || []).map((team, idx) => {
      const gained = Number(c.scores?.[idx] || 0);
      let award = gained;
      if (s.jokerArmedTeamIdx === idx && !s.jokerApplied && gained > 0) { award *= 2; s.jokerApplied = true; s.jokerUsed = true; s.jokerArmedTeamIdx = null; }
      return { ...team, score: Number(team.score || 0) + award };
    });
    s.competitionStatus = "completed";
    s.hostComment = `Koniec konkurencji ${GAME_META[c.gameId]?.name || ""}. Wyniki trafiają do tabeli programu!`;
    context.playRanking?.();
    context.playTone?.(680, 0.12); setTimeout(() => context.playTone?.(920, 0.2), 140);
    await save();
  }

  async function hostAction(action, payload = {}) {
    const c = comp(); if (!c) return;
    if (action === "review-accept" || action === "review-reject") return reviewAnswer(payload.id, action === "review-accept");
    if (action === "next-turn") return nextTurn();
    if (action === "finish") return completeCompetition();
    if (action === "spy-next") return nextTurn();
    if (action === "survey-next" && c.gameId === "ankietowani" && c.phase === "resolved") { c.phase = "playing"; await nextTurn(); return; }
  }

  function syncTimerFromState() { const c = comp(); if (c?.phase === "running" && ["marilyn", "gra_na_p", "9_5s"].includes(c.gameId) && !timer) startTimer(); else if (!c || c.phase !== "running") stopTimer(); }

  return {
    startCompetition, hostAction, playerAction, completeCompetition, save,
    getCompetition: comp, getState: tv, syncTimerFromState,
    getGameMeta: (id) => GAME_META[id] || { name: id, icon: "🎮" },
    getCycleInfo: (idx) => cycleInfo(idx, playerCount()),
    getPlayers: () => tvJoinedPlayers(room()),
    getPlayerName: (idx) => tvPlayerName(room(), idx),
    getRoom: room
  };
}
