const $ = id => document.getElementById(id), W = world;
const el = (tag, cls, text) => { const e = document.createElement(tag); if (cls) e.className = cls; if (text) e.textContent = text; return e; };
for (let i = 0; i < 45; i++) { const s = el('i','st'); s.style.cssText = `left:${Math.random()*100}%;top:${Math.random()*65}%;animation-delay:${Math.random()*3}s`; document.body.append(s); }
function photo(src) {
  const o = el('div','orb'), img = new Image(); img.alt = 'our photo';
  img.onerror = () => img.replaceWith('our photo goes here 🤍'); img.src = src; o.append(img); return o;
}
function hearts(x, y) {
  for (let i = 0; i < 12; i++) { const h = el('span','heart',['🤍','🩷','✨'][i%3]); h.style.cssText = `left:${x}px;top:${y}px;--x:${Math.random()*180-90}px;animation-delay:${i*.07}s`; document.body.append(h); setTimeout(() => h.remove(), 2800); }
}
function overlay(...kids) {
  const o = el('div','over'), b = el('button','go','close 🤍'); b.onclick = () => { o.remove(); o.then && o.then(); };
  o.append(...kids, b); document.body.append(o); return o;
}
const screens = [...document.querySelectorAll('.s')]; let at = 0;
function next() { screens[at].classList.remove('on'); screens[++at].classList.add('on'); scrollTo(0,0); }
document.querySelectorAll('.next').forEach(b => b.onclick = next);

// Music: mp3, warna halki music-box dhun
const song = new Audio(W.music); song.loop = true;
let ac, timer, n = 0, on = false, noFile = false; song.onerror = () => noFile = true;
function play(v) {
  on = v; $('music').style.opacity = v ? 1 : .45; clearInterval(timer);
  if (!v) return song.pause();
  if (!noFile) return song.play().catch(() => {});
  ac = ac || new (window.AudioContext || window.webkitAudioContext)(); ac.resume();
  const notes = [392,494,587,740,659,587,494,440,330,392,494,587,523,494,440,370];
  timer = setInterval(() => { const o = ac.createOscillator(), g = ac.createGain(), t = ac.currentTime;
    o.frequency.value = notes[n++ % 16]; g.gain.setValueAtTime(.06,t); g.gain.exponentialRampToValueAtTime(.001,t+2.2);
    o.connect(g).connect(ac.destination); o.start(t); o.stop(t+2.2); }, 620);
}
$('music').onclick = () => play(!on);
document.addEventListener('visibilitychange', () => document.hidden && on && play(false));

$('tap').onclick = () => { $('tap').hidden = $('hi').hidden = true; $('made').hidden = false; $('music').hidden = false; play(true); };
$('enter').onclick = () => { $('enter').onclick = null; $('door').classList.add('open'); setTimeout(next, 1900); };
new Image().src = 'assets/nokitty.png';
let waiting = false, noes = 0;
$('nope').onclick = () => {
  if (waiting || !$('enter').onclick) return;
  waiting = true;
  setTimeout(() => {
    const cat = el('img','gunpop'); cat.src = 'assets/nokitty.png'; cat.alt = 'offended kitten';
    const o = overlay(cat, el('h1','',noes ? 'Again?? 👀' : 'Nice try. 😭'));
    o.querySelector('button').textContent = 'Okay okay 🥺';
    o.then = () => { waiting = false; noes++; $('nope').style.translate = noes % 2 ? '0 8px' : '0 0'; };
  }, 220);
};
$('secret').onclick = () => overlay(el('h2','',W.starSecret));
$('cloud').onclick = e => { $('cloud').classList.add('up'); $('found').textContent = W.kittySecret; hearts(e.clientX, e.clientY); };

const spots = [[24,22],[76,18],[70,70],[28,76]], seen = new Set();
W.memories.slice(0,4).forEach((m,i) => {
  const s = el('button','star','★'); s.setAttribute('aria-label', m.title);
  s.style.cssText = `left:${spots[i][0]}%;top:${spots[i][1]}%;animation-delay:${i*.4}s`;
  s.onclick = () => { s.classList.add('seen'); seen.add(i);
    const o = overlay(photo(m.photo), el('h2','',m.title), el('p','hand',m.note));
    o.then = () => { if (seen.size === Math.min(4, W.memories.length)) { $('sky').classList.add('all'); $('after').hidden = false; } };
  };
  $('sky').append(s);
});

let love = 0;
$('more').onclick = e => {
  $('loves').append(el('li','',W.loves[love++])); hearts(e.clientX, e.clientY);
  if (love >= W.loves.length) { $('more').hidden = true; $('done').hidden = false; }
  else $('more').textContent = 'one more? 🥺';
};
$('letter').textContent = W.letter;
$('open').onclick = e => { hearts(e.clientX, e.clientY); $('seal').hidden = true; $('paper').hidden = false; scrollTo(0,0); };

let p = 0, holding;
function finale() {
  next();
  const add = (node, d) => { node.classList.add('f'); node.style.setProperty('--d', d+'s'); $('end').append(node); };
  W.newYear.forEach((t,i) => add(el(i === 2 ? 'h1' : 'h2','',t), i*2.6));
  add(el('p','name',W.herName), 8.2);
  add(photo(W.finalPhoto), 9.8);
  add(el('p','',W.finalMessage), 11.4);
  add(el('p','hand','— ' + W.myName + ', for 2027 and after'), 12.6);
  setTimeout(() => hearts(innerWidth/2, innerHeight*.6), 8400);
}
const stop = () => { clearInterval(holding); holding = null; if (p < 100) { p = 0; $('hold').style.setProperty('--p', 0); } };
const begin = () => { if (holding || p >= 100) return; holding = setInterval(() => { p += 2; $('hold').style.setProperty('--p', p); if (p >= 100) { stop(); finale(); } }, 40); };
$('hold').onpointerdown = begin; ['pointerup','pointerleave','pointercancel'].forEach(t => $('hold').addEventListener(t, stop));
$('hold').onkeydown = e => e.key === 'Enter' && begin(); $('hold').oncontextmenu = e => e.preventDefault();
