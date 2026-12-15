'use strict';

const byId = id => document.getElementById(id);
const pictures = [...document.querySelectorAll('.picture')];
const modal = document.querySelector('dialog');
const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
const pad = number => String(number).padStart(2, '0');
let sound = true;
let audio;
let trip = 0;
let round;
let view;
let noticeTimer;

function chime(notes) {
  if (!sound || !window.AudioContext) return;
  audio ??= new AudioContext();
  if (audio.state === 'suspended') audio.resume();
  notes.forEach((note, i) => {
    const time = audio.currentTime + i * 0.075;
    const wave = audio.createOscillator();
    const volume = audio.createGain();
    wave.frequency.value = note;
    wave.type = 'sine';
    volume.gain.setValueAtTime(0, time);
    volume.gain.linearRampToValueAtTime(0.09, time + 0.012);
    volume.gain.exponentialRampToValueAtTime(0.0001, time + 0.36);
    wave.connect(volume).connect(audio.destination);
    wave.start(time);
    wave.stop(time + 0.39);
  });
}

function notify(text) {
  clearTimeout(noticeTimer);
  byId('notice').textContent = text;
  noticeTimer = setTimeout(() => { byId('notice').textContent = ''; }, 1300);
}

function refreshClock() {
  const combo = byId('combo');
  if (!combo.hidden) {
    if (round.comboTime === 0) combo.hidden = true;
    else combo.style.setProperty('--remaining', round.comboTime.toFixed(2));
  }
  if (round.clue) byId('hint-time').value = round.clue.until - round.elapsed;

  const seconds = Math.ceil(round.remaining / 1000);
  const clock = `${pad(Math.floor(seconds / 60))}:${pad(seconds % 60)}`;
  if (byId('time').textContent === clock) return;
  byId('time').textContent = clock;
  byId('sand').style.transform = `scaleX(${seconds / round.scene.seconds})`;
  document.querySelector('.clock').classList.toggle('urgent', seconds <= 20);
}

function refreshScore() {
  byId('left').textContent = round.left;
  byId('score').textContent = round.score;
  byId('combo').textContent = `×${round.combo} Combo`;
  byId('combo').hidden = round.combo < 2 || round.comboTime === 0;
  byId('hints').textContent = round.hints;
  byId('hint').classList.toggle('showing', Boolean(round.clue));
  byId('hint').disabled = round.hints === 0 || Boolean(round.clue);
  [...byId('progress').children].forEach((pip, i) => pip.classList.toggle('found', i < round.found.size));
  refreshClock();
}

function start(level, points) {
  if (modal.open) modal.close();
  byId('notice').textContent = '';
  round = new Round(level, trip, points, performance.now());
  view = new Comparison(round, pictures);
  byId('number').textContent = pad(level + 1);
  byId('time').textContent = '';
  byId('place').textContent = round.scene.name;
  byId('difficulty').textContent = `${round.scene.difficulty} · ${round.scene.count} differences`;
  byId('progress').replaceChildren(...round.targets.map(() => document.createElement('span')));
  document.body.classList.remove('zooming');
  byId('zoom').setAttribute('aria-pressed', 'false');
  showRoute(level);
  refreshScore();
  round.lastTick = performance.now();
}

function ask(title, text, action, confirm, alternative, cancel) {
  byId('caption').textContent = `Postcat · ${round.scene.name}`;
  byId('heading').textContent = title;
  byId('summary').textContent = text;
  byId('guide').hidden = round.phase !== 'paused';
  byId('primary').textContent = action;
  byId('primary').onclick = confirm;
  byId('secondary').hidden = !alternative;
  byId('secondary').textContent = alternative || '';
  byId('secondary').onclick = cancel || null;
  if (!modal.open) modal.showModal();
  byId('primary').focus();
}

function resume() {
  modal.close();
  round.resume(performance.now());
}

function retry() {
  start(round.level, round.startScore);
}

function restartPrompt() {
  round.phase = 'confirm';
  ask('Restart level?', 'This resets your finds, timer and points for this stop.', 'Restart level', retry, 'Keep playing', resume);
}

function pause() {
  if (round.phase !== 'playing') return;
  round.phase = 'paused';
  ask('Delivery paused', '', 'Resume', resume, 'Restart level', restartPrompt);
}

function resolveRound() {
  refreshScore();
  if (round.phase === 'lost') {
    ask('Time’s up!', `${round.found.size} of ${round.targets.length} found. Give this delivery another try.`, 'Try again', retry);
    return;
  }
  const last = round.level === route.length - 1;
  const title = last ? 'Route complete!' : 'Postcard delivered!';
  const accuracy = round.misses ? `${round.misses} ${round.misses === 1 ? 'miss' : 'misses'}` : 'Perfect accuracy';
  const result = `${round.score} points · ${accuracy}\nTime and hint bonus +${round.bonus}`;
  ask(title, result, last ? 'New trip' : 'Next level', () => {
    if (last) {
      trip++;
      start(0, 0);
    } else start(round.level + 1, round.score);
  }, 'Replay level', retry);
}

function advance(now) {
  if (round.phase !== 'playing') return;
  const hadClue = Boolean(round.clue);
  round.tick(now);
  if (view.effects.length || (hadClue && (!round.clue || !reducedMotion.matches))) view.draw();
  if (round.phase === 'lost') resolveRound();
  else if (hadClue && !round.clue) refreshScore();
  else refreshClock();
}

function mark() {
  advance(performance.now());
  const { x, y } = view.cursor;
  const tolerance = Math.min(13, 6 * 640 / pictures[0].clientWidth);
  const effect = round.inspect(x, y, tolerance, view.onStamp(x, y));
  if (!effect) return;
  if (effect.miss) chime([230, 160]);
  else {
    if (view.zoom) toggleZoom();
    chime(round.left ? [660, 880, 990 + round.combo * 110] : [523, 659, 784, 1047, 1319]);
  }
  if (reducedMotion.matches) notify(effect.miss ? '−5s' : `+${effect.points}`);
  else view.effects.push({ ...effect, start: round.elapsed });
  refreshScore();
  view.draw();
  if (round.phase === 'lost') resolveRound();
  if (round.phase === 'won') {
    // 停表后仍完整绘制最后一次圈选。
    const finishedAt = performance.now();
    const animateLast = now => {
      round.elapsed += Math.max(0, now - round.lastTick);
      round.lastTick = now;
      view.draw();
      if (now - finishedAt < 720) requestAnimationFrame(animateLast);
      else resolveRound();
    };
    requestAnimationFrame(animateLast);
  }
}

function toggleZoom() {
  view.zoom = !view.zoom;
  byId('zoom').setAttribute('aria-pressed', String(view.zoom));
  document.body.classList.toggle('zooming', view.zoom);
  view.draw();
}

function clue() {
  advance(performance.now());
  if (!round.hint()) return;
  if (view.zoom) toggleZoom();
  chime([494, 740]);
  refreshScore();
  view.draw();
}

function toggleSound() {
  sound = !sound;
  byId('sound').setAttribute('aria-pressed', String(sound));
  drawIcon(byId('sound').firstElementChild, sound ? 'sound' : 'mute');
  if (sound) chime([659, 880]);
}

function point(event) {
  const bounds = event.currentTarget.getBoundingClientRect();
  view.cursor.x = (event.clientX - bounds.left) * 640 / bounds.width;
  view.cursor.y = (event.clientY - bounds.top) * 600 / bounds.height;
  if (view.aiming || view.zoom) {
    view.aiming = false;
    view.draw();
  }
}

for (const picture of pictures) {
  picture.addEventListener('pointermove', point);
  picture.addEventListener('click', event => {
    if (round.phase !== 'playing') return;
    point(event);
    mark();
  });
}
byId('sound').onclick = toggleSound;
byId('pause').onclick = pause;
byId('hint').onclick = clue;
byId('zoom').onclick = () => { if (round.phase === 'playing') toggleZoom(); };
modal.addEventListener('cancel', event => {
  event.preventDefault();
  if (['paused', 'confirm'].includes(round.phase)) resume();
});
document.addEventListener('visibilitychange', () => { if (document.hidden) pause(); });
const directions = { ArrowUp: [0, -1], ArrowDown: [0, 1], ArrowLeft: [-1, 0], ArrowRight: [1, 0] };
document.addEventListener('keydown', event => {
  if (event.ctrlKey || event.metaKey || event.altKey) return;
  const key = event.key.toLowerCase();
  if (event.repeat && ['escape', 'enter', ' '].includes(key)) {
    event.preventDefault();
    return;
  }
  if (modal.open) {
    if (key === 'p' && round.phase === 'paused' && !event.repeat) resume();
    return;
  }
  if (round.phase !== 'playing') return;
  const direction = directions[event.key];
  if (direction) {
    event.preventDefault();
    if (document.activeElement.tagName === 'BUTTON') document.activeElement.blur();
    view.aiming = true;
    const step = event.shiftKey ? 3 : 16;
    view.cursor.x = Math.min(640, Math.max(0, view.cursor.x + direction[0] * step));
    view.cursor.y = Math.min(600, Math.max(0, view.cursor.y + direction[1] * step));
    view.draw();
    return;
  }
  if (event.repeat) return;
  if (key === ' ' || key === 'enter') {
    if (event.target.tagName === 'BUTTON') return;
    event.preventDefault();
    view.aiming = true;
    mark();
  } else if (key === 'p' || key === 'escape') {
    // 阻止同一次 Esc 紧接着触发原生对话框的 cancel。
    event.preventDefault();
    pause();
  } else if (key === 'r') restartPrompt();
  else if (key === 'h') clue();
  else if (key === 'z') toggleZoom();
  else if (key === 'm') toggleSound();
});

byId('hint-time').max = Round.hintDuration;
drawEmblems();
start(0, 0);
function frame() {
  advance(performance.now());
  requestAnimationFrame(frame);
}
requestAnimationFrame(frame);
