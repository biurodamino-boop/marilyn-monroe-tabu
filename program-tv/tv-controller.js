const esc = (v) => String(v ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const button = (action, label, cls = "btn-gold", extra = "") => `<button type="button" class="${cls}" data-tv-action="${action}" ${extra}>${label}</button>`;

function teamName(engine, idx) { return engine.getState()?.teams?.[idx]?.name || `Drużyna ${idx + 1}`; }
function teamScore(engine, idx) { return Number(engine.getCompetition()?.scores?.[idx] || 0); }

export function renderTvHostCompetition(engine, state) {
  const s = state.tvState;
  const selected = s.lineup?.[s.gameIndex];
  const c = engine.getCompetition();
  const teams = s.teams || [];
  const teamCards = teams.map((team, idx) => {
    const participants = (state.tvParticipants || []).filter(p => Number(p.teamIdx) === idx);
    const names = participants.map(p => `${esc(p.name || "Gracz")} (${esc(p.slot || "? ")})`);
    return `<div class="pair-card"><div class="pair-card-head"><span>${esc(team.dot || "👥")} ${esc(team.name || `Drużyna ${idx+1}`)}</span><strong class="score-pts">${Number(team.score || 0)} pkt</strong></div><div class="slot-pill ${names.length ? "connected" : ""}"><span>Uczestnicy</span><strong>${names.join(" • ") || "Oczekiwanie na graczy"}</strong></div></div>`;
  }).join("");
  if (!c) return `<section class="host-dashboard"><div class="secret-box"><div class="secret-word">${esc(selected?.icon || "🎮")} ${esc(selected?.name || "Konkurencja")}</div><p>Przygotuj uczestników. Po rozpoczęciu konkurencji sterowanie i zgłoszenia pojawią się tutaj.</p>${state.tvRoomRole === "host" ? button("start", "▶ ROZPOCZNIJ KONKURENCJĘ", "btn-gold tv-engine-main") : ""}</div><div class="host-team-list">${teamCards}</div></section>`;
  const meta = engine.getGameMeta(c.gameId);
  const info = ["marilyn", "gra_na_p", "9_5s"].includes(c.gameId) ? engine.getCycleInfo(c.turnIdx) : null;
  const activeTeam = info ? teams[info.teamIdx] : null;
  let body = "";
  if (["marilyn", "gra_na_p"].includes(c.gameId)) {
    const pending = (c.pending || []).filter(p => p.status === "pending");
    body = `<div class="secret-box"><div class="turn-pill">${esc(activeTeam?.name || "Drużyna")} • TURA ${info.turnNum}/${info.total}</div><div class="timer-big ${c.secondsLeft <= 10 ? "timer-urgent" : ""}">${Number(c.secondsLeft || 0)}s</div><div class="secret-word">${c.gameId === "marilyn" ? "💋 Trwa odgadywanie haseł" : "🅿️ Trwa runda na literę P"}</div><p>Podpowiada: osoba ${info.clueSlot} • Zgaduje: osoba ${info.guessSlot}. Hasło jest widoczne wyłącznie na telefonach uprawnionych graczy.</p><strong>ZGŁOSZENIA DO OCENY (${pending.length})</strong><div class="tv-engine-review">${(c.pending || []).map(p => `<div class="slot-pill" style="margin-top:8px;display:flex;align-items:center;gap:8px;flex-wrap:wrap"><div style="flex:1"><strong>Zgłoszenie • ${esc(p.teamName || `Drużyna ${p.teamIdx+1}`)}</strong><small style="display:block;color:var(--muted)">${esc(p.playerName || "Gracz")} • ${p.action === "hit" ? "ZGŁOSZONO TRAFIENIE" : "PASS"} • ${p.delta > 0 ? "+2" : "-1"} pkt</small></div>${p.status === "pending" ? `${button("review-accept", "ZATWIERDŹ", "btn-green", `data-id="${esc(p.id)}"`)}${button("review-reject", "ODRZUĆ", "btn-ghost", `data-id="${esc(p.id)}"`)}` : `<b>${p.status === "accepted" ? "ZATWIERDZONE" : "ODRZUCONE"}</b>`}</div>`).join("") || `<p>Brak zgłoszeń.</p>`}</div></div>`;
  } else if (c.gameId === "spy") {
    const total = engine.getPlayers().length;
    body = `<div class="secret-box"><div class="turn-pill">🕵️ GRA W SZPIEGA • RUNDA ${Number(c.locationRound || 1)} • ${c.phase === "reveal" ? "SPRAWDZANIE RÓL" : c.phase === "questions" ? `PYTANIE ${Number(c.questionTurnIdx || 0)+1}/${total}` : c.phase === "claim_vote" ? "GŁOSOWANIE" : c.phase.toUpperCase()}</div><div class="secret-word">${c.phase === "resolved" ? "Wskazanie rozstrzygnięte" : "Trwa rozgrywka"}</div><p>Role, lokalizacja i treść prywatnych pytań nie są wyświetlane na ekranie hosta.</p>${c.claim ? `<div class="ok-msg">Zgłoszono wskazanie. Głosów: ${Object.keys(c.votes || {}).length}/${Math.max(0,total-1)}</div>` : `<div class="ok-msg">Oczekiwanie na wskazanie gracza.</div>`}${c.result ? `<div class="ok-msg">${esc(c.result)}</div>` : ""}${c.phase === "resolved" ? button("spy-next", c.locationRound >= s.pairCount*2 ? "ZAKOŃCZ KONKURENCJĘ" : "NASTĘPNA LOKALIZACJA →", "btn-gold tv-engine-main") : ""}</div>`;
  } else if (c.gameId === "rewolwer") {
    const activeRevTeam = teams[Number(c.activeTeamIdx || 0)];
    body = `<div class="secret-box"><div class="turn-pill">🔫 REWOLWER • WSPÓLNE HASŁO</div><div class="secret-word">Trafienia: ${Number(c.solved || 0)} / ${Number(c.targetSolved || s.pairCount*2)}</div><p>Hasło widzą na telefonach wszyscy gracze pełniący aktualnie rolę podpowiadających (A lub B). Teraz kolej na ${esc(activeRevTeam?.name || "pierwszą drużynę")}. Po pudle to samo hasło przechodzi do następnej drużyny. Po trafieniu +2 pkt, nowe hasło i zamiana ról we wszystkich drużynach.</p><div class="ok-msg">${esc(c.lastResult || "Trwa rozgrywka.")}</div>${c.phase === "finished" ? button("finish", "ZAKOŃCZ KONKURENCJĘ", "btn-gold tv-engine-main") : ""}</div>`;
  } else if (c.gameId === "9_5s") {
    body = `<div class="secret-box"><div class="turn-pill">${esc(activeTeam?.name || "Drużyna")} • TURA ${info.turnNum}/${info.total}</div><div class="timer-big">${Number(c.secondsLeft || 0)}s</div><div class="secret-word">${c.phase === "running" ? "Czas na odpowiedzi" : c.phase === "declaration" ? "Deklaracja liczby odpowiedzi" : "Weryfikacja odpowiedzi"}</div><p>Prompt jest dostępny uczestnikom na telefonach. Deklaracja po zakończeniu czasu: ${Number(c.claimedCount || 0)} odpowiedzi.</p>${c.phase === "voting" ? `<div class="ok-msg">Głosowanie: ${Object.keys(c.votes || {}).length}/${engine.getPlayers().length}</div>` : ""}${c.phase === "resolved" ? `<div class="ok-msg">${esc(c.result || "Rozstrzygnięto")}</div>${button("next-turn", c.turnIdx + 1 >= s.pairCount*4 ? "ZAKOŃCZ KONKURENCJĘ" : "NASTĘPNA TURA →", "btn-gold tv-engine-main")}` : ""}</div>`;
  } else if (c.gameId === "ankietowani") {
    body = `<div class="secret-box"><div class="turn-pill">📊 ANKIETOWANI • TURA ${Number(c.turnIdx || 0)+1}/${s.pairCount*4}</div><div class="secret-word">Odpowiedzi drużyny</div><div class="tv-engine-answers">${(c.answers || []).map((a,i)=>`<div>${a.revealed ? `${i+1}. ${esc(a.label)} • ${[6,4,2,1][i] || 0} pkt` : `${i+1}. Odpowiedź ukryta`}</div>`).join("")}</div>${c.lastFeedback ? `<div class="ok-msg">${esc(c.lastFeedback)}</div>` : ""}${c.phase === "resolved" ? button("survey-next", c.turnIdx + 1 >= s.pairCount*4 ? "ZAKOŃCZ KONKURENCJĘ" : "NASTĘPNA TURA →", "btn-gold tv-engine-main") : ""}</div>`;
  }
  return `<section class="host-dashboard"><div class="host-team-list">${teamCards}</div><div class="secret-box"><div class="tv-engine-kicker">${esc(meta.icon)} ${esc(meta.name)} • PANEL PROWADZĄCEGO</div><div class="tv-engine-status">${esc(c.phase.toUpperCase())}</div>${body}</div></section>`;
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
    if (c.phase === "reveal") panel = revealed ? `<div class="tv-player-state">TWOJA ROLA</div><div class="tv-player-word">${isSpy ? "🕵️ JESTEŚ SZPIEGIEM" : `📍 ${esc(c.location)}`}</div>${button("spy-claim-open", isSpy ? "ZGADNIJ LOKALIZACJĘ" : "WSKAŻ SZPIEGA", "btn-gold tv-player-big")}` : `<div class="tv-player-state">SPRAWDŹ SWOJĄ ROLĘ</div>${button("spy-reveal", "POKAŻ MOJĄ ROLĘ", "btn-gold tv-player-big")}`;
    else if (c.phase === "questions") {
      const myTurn = slotIndex === c.questionTurnIdx;
      panel = myTurn ? `<div class="tv-player-state">TWOJE PYTANIE • RUNDA ${c.questionRound}/2</div><div class="tv-player-word">${esc(c.questions?.[(c.questionRound - 1) * (s.pairCount * 2) + slotIndex] || "—")}</div>${button("spy-answered", "ODPOWIEDZIAŁEM", "btn-green tv-player-big")}` : `<div class="tv-player-word">⏳ CZEKAJ NA SWOJĄ KOLEJ</div>`;
      panel += button("spy-claim-open", isSpy ? "ZGADNIJ LOKALIZACJĘ" : "WSKAŻ SZPIEGA", "btn-gold tv-player-big");
    } else if (c.phase === "reveal") {
      panel = revealed
        ? `<div class="tv-player-state">TWOJA ROLA</div><div class="tv-player-word">${isSpy ? "🕵️ JESTEŚ SZPIEGIEM" : `📍 ${esc(c.location)}`}</div>${button("spy-claim-open", "WSKAŻ SZPIEGA / ZGADNIJ LOKALIZACJĘ", "btn-gold tv-player-big")}`
        : `<div class="tv-player-state">SPRAWDŹ SWOJĄ ROLĘ</div>${button("spy-reveal", "POKAŻ MOJĄ ROLĘ", "btn-gold tv-player-big")}`;
    } else if (c.phase === "questions") {
      const myTurn = slotIndex === c.questionTurnIdx;
      panel = `<div class="tv-player-state">${myTurn ? `TWOJE PYTANIE • RUNDA ${c.questionRound}/2` : "⏳ CZEKAJ NA SWOJĄ KOLEJ"}</div>${myTurn ? `<div class="tv-player-word">${esc(c.questions?.[(c.questionRound - 1) * (s.pairCount * 2) + slotIndex] || "—")}</div>${button("spy-answered", "ODPOWIEDZIAŁEM", "btn-green tv-player-big")}` : ""}${button("spy-claim-open", "WSKAŻ SZPIEGA / ZGADNIJ LOKALIZACJĘ", "btn-gold tv-player-big")}`;
    } else if (c.phase === "claim") {
      const placeholder = isSpy ? "Wpisz lokalizację…" : "Wpisz imię szpiega…";
      const playerOptions = engine.getPlayers().filter(p => p.slotIndex !== slotIndex).map(p => `<option value="${esc(p.name)}">${esc(p.name)} • ${esc(teamName(engine, p.teamIdx))}</option>`).join("");
      panel = `<div class="tv-player-state">${isSpy ? "ZGADNIJ LOKALIZACJĘ" : "WSKAŻ SZPIEGA"}</div>${isSpy ? `<input class="input-control tv-player-input" id="tvSpyClaimInput" placeholder="${placeholder}">` : `<select class="input-control tv-player-input" id="tvSpyClaimInput"><option value="">Wybierz szpiega…</option>${playerOptions}</select>`}<button type="button" class="btn-gold tv-player-big" data-tv-action="spy-claim">${isSpy ? "ZGADNIJ LOKALIZACJĘ" : "WSKAŻ SZPIEGA"}</button>`;
    } else if (c.phase === "claim_vote") {
      panel = `<div class="tv-player-state">WSKAZANIE: ${esc(c.claim?.name)} — ${esc(c.claim?.text)}</div>${c.claim?.slotIndex === slotIndex ? `<p>Czekasz na głosy pozostałych graczy.</p>` : `<div class="tv-player-actions">${button("spy-vote-yes", "TAK", "btn-green tv-player-big")}${button("spy-vote-no", "NIE", "btn-red tv-player-big")}</div>`}`;
    } else panel = `<div class="tv-player-word">${esc(c.result || "Głosowanie zakończone.")}</div>`;
  } else if (c.gameId === "rewolwer") {
    const activeTeam = Number(c.activeTeamIdx || 0);
    const clueSlot = c.clueSlot || "A";
    const guessSlot = c.guessSlot || (clueSlot === "A" ? "B" : "A");
    const isClue = session.slot === clueSlot;
    const isActiveGuess = session.teamIdx === activeTeam && session.slot === guessSlot;
    const activeTeamName = s.teams?.[activeTeam]?.name || `Drużyna ${activeTeam + 1}`;
    panel = c.phase === "finished" ? `<div class="tv-player-word">🏁 KONIEC REWOLWERA</div>` : isClue ? `<div class="tv-player-state">WSZYSCY GRACZE ${clueSlot} PODPOWIADAJĄ • JEDNO SŁOWO NA TURĘ</div><div class="tv-player-word">${esc(c.card?.word || "—")}</div><p>Teraz podpowiada drużyna ${esc(activeTeamName)}. Każda kolejna drużyna dodaje słowo do tego samego hasła.</p>` : isActiveGuess ? `<div class="tv-player-state">TWOJA DRUŻYNA – TERAZ ZGADUJE</div><div class="tv-player-word">HASŁO UKRYTE</div><div class="tv-player-actions">${button("rewolwer-hit", "ZGADŁ +2 PKT", "btn-green tv-player-big")}${button("rewolwer-miss", "NIE ZGADŁ", "btn-red tv-player-big")}</div>` : `<div class="tv-player-state">OCZEKIWANIE NA SWOJĄ KOLEJ</div><div class="tv-player-word">HASŁO UKRYTE</div><p>Teraz próbuje odgadnąć ${esc(activeTeamName)}. Podpowiedzi się kumulują.</p>`;
    panel += `<p>Trafienia ${c.solved}/${c.targetSolved}</p>${c.lastResult ? `<div class="tv-engine-result">${esc(c.lastResult)}</div>` : ""}`;
  } else if (c.gameId === "9_5s") {
    const active = info.teamIdx === session.teamIdx && info.clueSlot === session.slot;
    panel = `<div class="tv-player-state">${active ? "TWOJA KOLEJ – ODPOWIADASZ" : "OBSERWUJESZ"} • ${c.secondsLeft}s</div><div class="tv-player-word">${esc(c.card?.prompt || "—")}</div><div class="tv-engine-result">Zgłoszone odpowiedzi: ${c.claimedCount || 0}</div>${active && c.phase === "declaration" ? `<div class="tv-player-actions">${button("95-minus", "−1", "btn-ghost tv-player-big")}${button("95-plus", "+1", "btn-gold tv-player-big")}${button("95-submit", "ZATWIERDŹ DEKLARACJĘ", "btn-green tv-player-big")}</div>` : ""}${c.phase === "voting" ? `<div class="tv-player-actions">${button("95-vote-yes", "AKCEPTUJĘ", "btn-green tv-player-big")}${button("95-vote-no", "NIE AKCEPTUJĘ", "btn-red tv-player-big")}</div>` : ""}${c.phase === "resolved" ? `<p>${esc(c.result || "")}</p>` : ""}`;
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
