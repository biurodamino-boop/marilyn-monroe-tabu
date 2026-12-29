const esc = (v) => String(v ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const button = (action, label, cls = "btn-gold", extra = "") => `<button type="button" class="${cls}" data-tv-action="${action}" ${extra}>${label}</button>`;

function teamName(engine, idx) { return engine.getState()?.teams?.[idx]?.name || `Drużyna ${idx + 1}`; }
function teamScore(engine, idx) { return Number(engine.getCompetition()?.scores?.[idx] || 0); }

export function renderTvHostCompetition(engine, state) {
  const s = state.tvState;
  const selected = s.lineup?.[s.gameIndex];
  const c = engine.getCompetition();
  if (!c) return `<section class="tv-engine-panel"><div class="tv-engine-kicker">KONKURENCJA ${s.gameIndex + 1} / 3</div><h2>${esc(selected?.icon || "🎮")} ${esc(selected?.name || "Konkurencja")}</h2><p>Osobny silnik Programu TV 2.0. Zwykłe silniki gier nie są uruchamiane.</p>${state.tvRoomRole === "host" ? button("start", "▶ ROZPOCZNIJ KONKURENCJĘ", "btn-gold tv-engine-main") : `<div class="tv-engine-result">Najpierw uruchom pokój multiplayer jako Host, a następnie dołącz uczestników z telefonów.</div>`}</section>`;
  const meta = engine.getGameMeta(c.gameId);
  const scores = (c.scores || []).map((score, idx) => `<div class="tv-engine-score"><span>${esc(teamName(engine, idx))}</span><strong>${score} pkt</strong></div>`).join("");
  let body = "";
  if (["marilyn", "gra_na_p"].includes(c.gameId)) {
    const info = engine.getCycleInfo(c.turnIdx);
    body = `<div class="tv-engine-word">${esc(c.card?.word || "—")}</div>${c.gameId === "marilyn" ? `<div class="tv-engine-forbidden">${(c.card?.forbidden || []).map(w => `<span>🚫 ${esc(w)}</span>`).join("")}</div>` : `<p>Podpowiedzi wyłącznie na literę P.</p>`}<div class="tv-engine-meta">${esc(teamName(engine, info.teamIdx))} • Osoba ${info.clueSlot} podpowiada → ${info.guessSlot} zgaduje • Tura ${info.turnNum}/${info.total}</div><div class="tv-engine-timer">${c.secondsLeft ?? 0}s</div><p>Oczekujące zgłoszenia: ${(c.pending || []).filter(p => p.status === "pending").length}</p><div class="tv-engine-review">${(c.pending || []).map(p => `<div class="tv-engine-review-row"><span><b>${esc(p.word)}</b><small>${esc(p.teamName)} • ${esc(p.playerName)} • ${p.action === "hit" ? "ZGADŁ" : "PASS"} (${p.delta > 0 ? "+2" : "-1"})</small></span>${p.status === "pending" ? `${button("review-accept", "ZATWIERDŹ", "btn-green", `data-id="${esc(p.id)}"`)}${button("review-reject", "ODRZUĆ", "btn-ghost", `data-id="${esc(p.id)}"`)}` : `<b>${p.status === "accepted" ? "ZATWIERDZONE" : "ODRZUCONE"}</b>`}</div>`).join("") || "Brak zgłoszeń."}</div>${c.phase === "review" && !(c.pending || []).some(p => p.status === "pending") ? button("next-turn", c.turnIdx + 1 >= engine.getState().pairCount * 4 ? "ZAKOŃCZ KONKURENCJĘ" : "NASTĘPNA TURA →", "btn-gold tv-engine-main") : ""}`;
  } else if (c.gameId === "spy") {
    const total = engine.getPlayers().length;
    const qSlot = c.questionTurnIdx;
    body = `<div class="tv-engine-word">📍 ${esc(c.location || "—")}</div><div class="tv-engine-meta">Lokalizacja ${c.locationRound}/${engine.getState().pairCount * 2} • ${c.phase === "reveal" ? "Sprawdzanie ról" : c.phase === "questions" ? `Pytania ${c.questionRound}/2 • ${qSlot + 1}/${total}` : c.phase === "claim_vote" ? "Głosowanie nad wskazaniem" : c.phase === "resolved" ? "Rozstrzygnięte" : "Przygotowanie"}</div>${c.phase === "questions" ? `<div class="tv-engine-question">${esc(c.questions?.[(c.questionRound - 1) * total + qSlot] || "—")}<small>Odpowiada: ${esc(engine.getPlayerName(qSlot))}</small></div>` : ""}${c.claim ? `<p><b>${esc(c.claim.name)}</b>: ${esc(c.claim.text)}</p>` : ""}${c.result ? `<div class="tv-engine-result">${esc(c.result)}</div>` : ""}${c.phase === "resolved" ? button("spy-next", c.locationRound >= engine.getState().pairCount * 2 ? "ZAKOŃCZ KONKURENCJĘ" : "NASTĘPNA LOKALIZACJA →", "btn-gold tv-engine-main") : `<p>Głosy: ${Object.keys(c.votes || {}).length}/${Math.max(0, total - (c.claim ? 1 : 0))}</p>`}`;
  } else if (c.gameId === "rewolwer") {
    body = `<div class="tv-engine-word">${esc(c.card?.word || "—")}</div><div class="tv-engine-meta">Trafienia ${c.solved}/${c.targetSolved} • Próby ${c.attempts}/${c.maxAttempts}</div><div class="tv-engine-result">${esc(c.lastResult || "Podpowiadający widzi hasło, zgadujący nie.")}</div>${c.phase === "finished" ? button("finish", "ZAKOŃCZ KONKURENCJĘ", "btn-gold tv-engine-main") : "<p>Po trafieniu losuje się kolejne hasło. Po nietrafieniu kolej przechodzi dalej.</p>"}`;
  } else if (c.gameId === "9_5s") {
    const info = engine.getCycleInfo(c.turnIdx);
    body = `<div class="tv-engine-word">${esc(c.card?.prompt || "—")}</div><div class="tv-engine-meta">${esc(teamName(engine, info.teamIdx))} • Osoba ${info.clueSlot} • Tura ${info.turnNum}/${info.total}</div><div class="tv-engine-timer">${c.secondsLeft ?? 0}s</div><div class="tv-engine-result">Zgłoszone poprawne odpowiedzi: ${c.claimedCount || 0}</div>${c.phase === "voting" ? `<p>Głosowanie: ${Object.keys(c.votes || {}).length}/${engine.getPlayers().length}</p>` : ""}${c.phase === "resolved" ? `<div class="tv-engine-result">${esc(c.result || "")}</div>${button("next-turn", c.turnIdx + 1 >= engine.getState().pairCount * 4 ? "ZAKOŃCZ KONKURENCJĘ" : "NASTĘPNA TURA →", "btn-gold tv-engine-main")}` : ""}`;
  } else if (c.gameId === "ankietowani") {
    const active = c.turnIdx % engine.getState().pairCount;
    body = `<div class="tv-engine-question">${esc(c.card?.question || "—")}</div><div class="tv-engine-meta">${esc(teamName(engine, active))} • Tura ${c.turnIdx + 1}/${engine.getState().pairCount * 4}</div><div class="tv-engine-answers">${(c.answers || []).map((a, i) => `<div>${a.revealed ? `${i + 1}. ${esc(a.label)} • ${[6,4,2,1][i] || 0} pkt` : `${i + 1}. —`}</div>`).join("")}</div>${c.lastAnswer ? `<div class="tv-engine-result">${esc(c.lastAnswer)} — ${esc(c.lastFeedback)}</div>` : ""}${c.phase === "resolved" ? button("survey-next", c.turnIdx + 1 >= engine.getState().pairCount * 4 ? "ZAKOŃCZ KONKURENCJĘ" : "NASTĘPNA TURA →", "btn-gold tv-engine-main") : "<p>Odpowiedź wpisuje aktywna drużyna na telefonie.</p>"}`;
  }
  return `<section class="tv-engine-panel"><div class="tv-engine-kicker">SILNIK PROGRAMU TV 2.0 • ${esc(meta.name)}</div><h2>${esc(meta.icon)} ${esc(meta.name)}</h2><div class="tv-engine-status">${esc(c.phase.toUpperCase())}</div>${body}<div class="tv-engine-scoreboard">${scores}</div></section>`;
}

export function renderTvPlayer(el, engine, room, session, onAction) {
  const s = room?.tvState;
  const c = s?.competition;
  if (!c) {
    el.innerHTML = `<div class="card-panel"><div class="tv-engine-kicker">📺 ZERO PRESJI SHOW 2.0</div><div class="secret-word">⏳ Oczekiwanie na start konkurencji</div><p>${esc(session.name)} • ${esc(s?.teams?.[session.teamIdx]?.name || "Drużyna")}</p></div>`;
    return;
  }
  const team = s.teams?.[session.teamIdx] || { name: "Drużyna", score: 0 };
  const slotIndex = session.teamIdx * 2 + (session.slot === "B" ? 1 : 0);
  const info = ["marilyn", "gra_na_p", "9_5s"].includes(c.gameId) ? engine.getCycleInfo(c.turnIdx) : null;
  let panel = "";
  if (["marilyn", "gra_na_p"].includes(c.gameId)) {
    const active = info.teamIdx === session.teamIdx;
    const clue = active && info.clueSlot === session.slot;
    const guess = active && info.guessSlot === session.slot;
    panel = guess ? `<div class="tv-player-state">🙈 TWOJA KOLEJ – ZGADUJESZ</div><div class="tv-player-word">HASŁO UKRYTE</div>` : `<div class="tv-player-state">${clue ? "🎙️ PODPOWIADASZ" : "👀 OBSERWUJESZ"} • ${c.secondsLeft}s</div><div class="tv-player-word">${esc(c.card?.word || "—")}</div>${c.gameId === "marilyn" ? `<div class="tv-engine-forbidden">${(c.card?.forbidden || []).map(w => `<span>🚫 ${esc(w)}</span>`).join("")}</div>` : `<p>Podpowiedzi tylko na literę P.</p>`}${clue && c.phase === "running" ? `<div class="tv-player-actions">${button("hit", "ZGADŁ", "btn-green tv-player-big")}${button("pass", "PASS", "btn-red tv-player-big")}</div>` : ""}`;
  } else if (c.gameId === "spy") {
    const isSpy = (c.spySlots || []).includes(slotIndex);
    const revealed = Boolean(c.revealed?.[String(slotIndex)]);
    if (c.phase === "reveal") panel = revealed ? `<div class="tv-player-state">TWOJA ROLA</div><div class="tv-player-word">${isSpy ? "🕵️ JESTEŚ SZPIEGIEM" : `📍 ${esc(c.location)}`}</div>` : `<div class="tv-player-state">SPRAWDŹ SWOJĄ ROLĘ</div>${button("spy-reveal", "POKAŻ MOJĄ ROLĘ", "btn-gold tv-player-big")}`;
    else if (c.phase === "questions") {
      const myTurn = slotIndex === c.questionTurnIdx;
      panel = myTurn ? `<div class="tv-player-state">TWOJE PYTANIE • RUNDA ${c.questionRound}/2</div><div class="tv-player-word">${esc(c.questions?.[(c.questionRound - 1) * (s.pairCount * 2) + slotIndex] || "—")}</div>${button("spy-answered", "ODPOWIEDZIAŁEM", "btn-green tv-player-big")}` : `<div class="tv-player-word">⏳ CZEKAJ NA SWOJĄ KOLEJ</div>`;
    } else if (c.phase === "claim") {
      const placeholder = isSpy ? "Wpisz lokalizację…" : "Wpisz imię szpiega…";
      const playerOptions = engine.getPlayers().filter(p => p.slotIndex !== slotIndex).map(p => `<option value="${esc(p.name)}">${esc(p.name)} • ${esc(teamName(engine, p.teamIdx))}</option>`).join("");
      panel = `<div class="tv-player-state">${isSpy ? "ZGADNIJ LOKALIZACJĘ" : "WSKAŻ SZPIEGA"}</div>${isSpy ? `<input class="input-control tv-player-input" id="tvSpyClaimInput" placeholder="${placeholder}">` : `<select class="input-control tv-player-input" id="tvSpyClaimInput"><option value="">Wybierz szpiega…</option>${playerOptions}</select>`}<button type="button" class="btn-gold tv-player-big" data-tv-action="spy-claim">${isSpy ? "ZGADNIJ LOKALIZACJĘ" : "WSKAŻ SZPIEGA"}</button>`;
    } else if (c.phase === "claim_vote") {
      panel = `<div class="tv-player-state">WSKAZANIE: ${esc(c.claim?.name)} — ${esc(c.claim?.text)}</div>${c.claim?.slotIndex === slotIndex ? `<p>Czekasz na głosy pozostałych graczy.</p>` : `<div class="tv-player-actions">${button("spy-vote-yes", "TAK", "btn-green tv-player-big")}${button("spy-vote-no", "NIE", "btn-red tv-player-big")}</div>`}`;
    } else panel = `<div class="tv-player-word">${esc(c.result || "Głosowanie zakończone.")}</div>`;
  } else if (c.gameId === "rewolwer") {
    const activeTeam = c.attempts % s.pairCount;
    const clueSlot = Math.floor(c.attempts / s.pairCount) % 2 === 0 ? "A" : "B";
    const isClue = session.teamIdx === activeTeam && session.slot === clueSlot;
    const isGuess = session.teamIdx === activeTeam && session.slot !== clueSlot;
    panel = c.phase === "finished" ? `<div class="tv-player-word">🏁 KONIEC REWOLWERA</div>` : isClue ? `<div class="tv-player-state">PODPOWIADASZ • JEDNO SŁOWO</div><div class="tv-player-word">${esc(c.card?.word || "—")}</div>` : isGuess ? `<div class="tv-player-state">TWOJA KOLEJ – ZGADUJESZ</div><div class="tv-player-word">HASŁO UKRYTE</div><div class="tv-player-actions">${button("rewolwer-hit", "ZGADŁ", "btn-green tv-player-big")}${button("rewolwer-miss", "NIE ZGADŁ", "btn-red tv-player-big")}</div>` : `<div class="tv-player-word">OBSERWUJESZ POJEDYNEK</div>`;
    panel += `<p>Próby ${c.attempts}/${c.maxAttempts} • Trafienia ${c.solved}/${c.targetSolved}</p>`;
  } else if (c.gameId === "9_5s") {
    const active = info.teamIdx === session.teamIdx && info.clueSlot === session.slot;
    panel = `<div class="tv-player-state">${active ? "TWOJA KOLEJ – ODPOWIADASZ" : "OBSERWUJESZ"} • ${c.secondsLeft}s</div><div class="tv-player-word">${esc(c.card?.prompt || "—")}</div><div class="tv-engine-result">Zgłoszone odpowiedzi: ${c.claimedCount || 0}</div>${active && c.phase === "running" ? `<div class="tv-player-actions">${button("95-minus", "−1", "btn-ghost tv-player-big")}${button("95-plus", "+1", "btn-gold tv-player-big")}${button("95-submit", "WYŚLIJ DO GŁOSOWANIA", "btn-green tv-player-big")}</div>` : ""}${c.phase === "voting" ? `<div class="tv-player-actions">${button("95-vote-yes", "AKCEPTUJĘ", "btn-green tv-player-big")}${button("95-vote-no", "NIE AKCEPTUJĘ", "btn-red tv-player-big")}</div>` : ""}${c.phase === "resolved" ? `<p>${esc(c.result || "")}</p>` : ""}`;
  } else if (c.gameId === "ankietowani") {
    const active = c.turnIdx % s.pairCount === session.teamIdx;
    panel = `<div class="tv-player-state">${active ? "TWOJA DRUŻYNA ODPOWIADA" : "OCZEKIWANIE NA SWOJĄ KOLEJ"}</div><div class="tv-player-word">${esc(c.card?.question || "—")}</div>${active && c.phase === "playing" ? `<input class="input-control tv-player-input" id="tvSurveyInput" placeholder="Wpisz odpowiedź…">${button("survey-answer", "WYŚLIJ ODPOWIEDŹ", "btn-gold tv-player-big")}` : ""}${c.lastFeedback ? `<p>${esc(c.lastFeedback)}</p>` : ""}`;
  }
  el.innerHTML = `<div class="card-panel tv-player-card"><div class="tv-engine-kicker">${esc(engine.getGameMeta(c.gameId).icon)} ${esc(engine.getGameMeta(c.gameId).name)} • PROGRAM TV 2.0</div><div class="tv-player-heading">${esc(session.name)}<small>${esc(team.name)} • ${team.score || 0} pkt w rankingu programu</small></div>${panel}</div>`;
  el.querySelectorAll("[data-tv-action]").forEach((btn) => btn.addEventListener("click", () => {
    const action = btn.getAttribute("data-tv-action");
    const payload = {};
    if (action === "spy-claim") payload.text = document.getElementById("tvSpyClaimInput")?.value || "";
    if (action === "survey-answer") payload.text = document.getElementById("tvSurveyInput")?.value || "";
    if (action === "spy-vote-yes" || action === "95-vote-yes") payload.vote = "yes";
    if (action === "spy-vote-no" || action === "95-vote-no") payload.vote = "no";
    const mapped = action.replace("spy-vote-yes", "spy-vote").replace("spy-vote-no", "spy-vote").replace("95-vote-yes", "95-vote").replace("95-vote-no", "95-vote");
    btn.disabled = true;
    Promise.resolve(onAction(session, mapped, payload)).catch((error) => {
      console.error("Program TV 2.0 – akcja uczestnika:", error);
      btn.disabled = false;
      alert(error?.message || "Nie udało się zsynchronizować akcji. Spróbuj ponownie.");
    });
  }));
}

export function bindTvHostActions(root, engine, context) {
  root.querySelectorAll("[data-tv-action]").forEach((btn) => btn.addEventListener("click", async () => {
    const action = btn.getAttribute("data-tv-action");
    const payload = {};
    if (btn.hasAttribute("data-id")) payload.id = btn.getAttribute("data-id");
    btn.disabled = true;
    try {
      if (action === "start") await engine.startCompetition();
      else await engine.hostAction(action, payload);
    } catch (error) {
      console.error("Program TV 2.0:", error);
      alert(error?.message || "Nie udało się wykonać akcji Programu TV.");
      btn.disabled = false;
    }
  }));
}
