let sound_on = true;

const file_names = {
  move: 'move',
  capture: 'kill',
  sac_rook: 'sacR',
  sac_queen: 'sacQ',
  sac_knight: 'sacK',
  sac_bishop: 'sacB',
  castle: 'cas',
  check: 'check',
  promote: 'prom',
  draw: 'draw',
  illegal: 'ilg',
  new_game: 'ng',
  win: 'win',
  lose: 'lose',
};

const file_types = ['mp3', 'wav', 'ogg'];
const sound_files = {};

function load_file(name, type_index) {
  if (type_index >= file_types.length || typeof Audio === 'undefined') return;
  const audio = new Audio();
  audio.preload = 'auto';
  audio.addEventListener('canplaythrough', () => {
    if (!sound_files[name]) sound_files[name] = audio;
  }, { once: true });  
  audio.addEventListener('error', () => load_file(name, type_index + 1), { once: true });
  audio.src = 'sounds/' + file_names[name] + '.' + file_types[type_index];
  audio.load();
}

for (const name in file_names) load_file(name, 0);

function play_sound(name) {
  if (!sound_on) return;
  const audio = sound_files[name];
  if (!audio) return;
  const copy = audio.cloneNode();
  const result = copy.play();
  if (result && result.catch) result.catch(() => {});
}

function play_level_sound(level) {
}

function toggle_sound() {
  sound_on = !sound_on;
  return sound_on;
}
