const find = id => document.getElementById(id);
const film = find('film'), song = find('song'), cinema = find('cinema');
const music = find('music');
let resumeMusic = false;
function updateMusic() {
  const playing = !song.paused;
  music.setAttribute('aria-pressed', String(playing));
  music.setAttribute('aria-label', playing ? 'Pause invitation music' : 'Play invitation music');
  music.querySelector('span').textContent = playing ? 'Music on' : 'Music off';
}
song.addEventListener('play', updateMusic);
song.addEventListener('pause', updateMusic);
music.addEventListener('click', () => {
  if (song.paused) song.play().catch(updateMusic);
  else song.pause();
});
find('watch').addEventListener('click', () => {
  resumeMusic = !song.paused;
  song.pause();
  cinema.showModal();
  film.currentTime = 0;
  film.play().catch(() => film.focus());
});
find('close').addEventListener('click', () => cinema.close());
cinema.addEventListener('close', () => {
  film.pause();
  if (resumeMusic) song.play().catch(updateMusic);
});
film.addEventListener('ended', () => cinema.close());
const revealButton = find('date-reveal');
function reveal() {
  revealButton.querySelector('.covered').hidden = true;
  revealButton.querySelector('.revealed').hidden = false;
  revealButton.setAttribute('aria-label','2 February 2027 at 4 PM');
}
revealButton.addEventListener('pointerdown', reveal);
revealButton.addEventListener('click', reveal);
const departure = Date.parse('2027-02-02T16:00:00+05:30');
function updateCountdown() {
  const delta = departure - Date.now();
  const days = Math.ceil(delta / 86400000);
  find('countdown').textContent = delta > 0 ? days + (days === 1 ? ' day' : ' days') + ' to the Barat' : '2 February 2027 · Barat day';
}
updateCountdown();
setInterval(updateCountdown, 30000);
