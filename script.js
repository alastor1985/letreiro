// script.js
const root = document.documentElement;
const speedRange = document.getElementById('speedRange');
const speedNumber = document.getElementById('speedNumber');
const alignSelect = document.getElementById('alignSelect');
const paddingRange = document.getElementById('paddingRange');
const screenWidth = document.getElementById('screenWidth');
const screenHeight = document.getElementById('screenHeight');
const marquee = document.getElementById('marquee');

function setSpeed(seconds){
  root.style.setProperty('--speed-seconds', seconds + 's');
  speedRange.value = seconds;
  speedNumber.value = seconds;
}

speedRange.addEventListener('input', (e) => setSpeed(e.target.value));
speedNumber.addEventListener('input', (e) => {
  let v = parseFloat(e.target.value);
  if (isNaN(v)) v = 8;
  if (v < 2) v = 2;
  setSpeed(v);
});

alignSelect.addEventListener('change', (e) => {
  root.style.setProperty('--text-align', e.target.value);
  marquee.style.textAlign = e.target.value;
});

paddingRange.addEventListener('input', (e) => {
  root.style.setProperty('--screen-padding', e.target.value + 'px');
});

screenWidth.addEventListener('input', (e) => {
  let w = parseInt(e.target.value, 10) || 900;
  root.style.setProperty('--screen-width', w + 'px');
  document.querySelector('.controls').style.width = w + 'px';
});

screenHeight.addEventListener('input', (e) => {
  let h = parseInt(e.target.value, 10) || 150;
  root.style.setProperty('--screen-height', h + 'px');
});

setSpeed(parseFloat(speedRange.value));
root.style.setProperty('--screen-padding', paddingRange.value + 'px');
root.style.setProperty('--text-align', alignSelect.value);
root.style.setProperty('--screen-width', screenWidth.value + 'px');
root.style.setProperty('--screen-height', screenHeight.value + 'px');
