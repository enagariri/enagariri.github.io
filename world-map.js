const places = [
  { ja: 'ペガサスの夜空', en: 'Pegasus Night Sky', x: 40, y: 8, image: 'pegasus', animal: 'ペガサス' },
  { ja: '白虎の氷の国', en: 'White Tiger’s Ice Kingdom', x: 89.6, y: 18, image: 'byakko', animal: '白虎',
    video: 'https://www.youtube.com/watch?v=3Gv7A6XrBqA', title: 'De Tigride Alba' },
  { ja: '白象の神殿', en: 'White Elephant’s Temple', x: 74, y: 24.6, image: 'zou', animal: '白象',
    video: 'https://www.youtube.com/watch?v=ftwGJbHYhZw', title: 'De Elephante Albo' },
  { ja: 'グリフォンの山', en: 'Griffin Mountain', x: 9.5, y: 30.2, image: 'griffin', animal: 'グリフォン' },
  { ja: 'ららの木', en: 'Lala’s Tree', x: 28, y: 37.2, image: 'riri', animal: 'りりちゃん' },
  { ja: 'ヤタガラスの風の森', en: 'Yatagarasu’s Windwood', x: 15.1, y: 39.5, image: 'suncrow', animal: 'ヤタガラス',
    video: 'https://www.youtube.com/watch?v=p5nkyVWYhfs', title: 'De Corvo Tripede' },
  { ja: '九尾の狐の林', en: 'Nine-Tailed Fox Grove', x: 28.7, y: 47.7, image: 'kyubi', animal: '九尾の狐' },
  { ja: 'サラマンダーの火山', en: 'Salamander Volcano', x: 88.9, y: 52.8, image: 'salamander', animal: 'サラマンダー',
    video: 'https://www.youtube.com/watch?v=JUOVXXJvZxk', title: 'De Salamandra' },
  { ja: '鳳凰の泉の森', en: 'Forest of the Phoenix Spring', x: 65.5, y: 57.7, image: 'hoo', animal: '鳳凰',
    video: 'https://www.youtube.com/watch?v=fVHFCvgi9x8', title: 'De Phoenice' },
  { ja: 'ユニコーンの花園', en: 'Unicorn’s Flower Garden', x: 79.2, y: 61.3, image: 'unicorn', animal: 'ユニコーン' },
  { ja: '星の砂丘', en: 'Star Dunes', x: 16.4, y: 62.8, story: '星の粒が風に舞う、三日月の石門がある砂丘。' },
  { ja: '白鹿の花渓谷', en: 'White Stag’s Blossom Valley', x: 34.5, y: 68.9, image: 'whitestag', animal: '白鹿' },
  { ja: '星しずくの海', en: 'Sea of Starlight', x: 19, y: 85.6, story: '波間に星のしずくがきらめく海。オクトパスの物語は準備中。' },
];

const map = document.querySelector('#world-map');
const directory = document.querySelector('#world-places');
const detail = document.querySelector('#world-detail');
const portrait = document.querySelector('#world-portrait');
const name = document.querySelector('#world-name');
const english = document.querySelector('#world-english');
const story = document.querySelector('#world-story');
const video = document.querySelector('#world-video');
let active;

function showPlace(place) {
  if (place === active) return;
  for (const control of active?.controls ?? []) control.setAttribute('aria-pressed', 'false');
  active = place;
  for (const control of place.controls) control.setAttribute('aria-pressed', 'true');
  name.textContent = place.ja;
  english.textContent = place.en;
  story.textContent = place.story ?? place.title ?? place.animal;
  portrait.hidden = !place.image;
  if (place.image) {
    portrait.alt = place.animal + 'の絵';
    portrait.src = place.image === 'riri' ? 'images/riri.webp' : `images/world/${place.image}.webp`;
  } else {
    portrait.removeAttribute('src');
  }
  video.hidden = !place.video;
  if (place.video) video.href = place.video;
  else video.removeAttribute('href');
}

function placeButton(place, className) {
  const button = document.createElement('button');
  button.type = 'button';
  button.className = className;
  button.setAttribute('aria-controls', 'world-detail');
  button.setAttribute('aria-pressed', 'false');
  const translation = document.createElement('span');
  translation.lang = 'en';
  translation.textContent = place.en;
  button.append(place.ja, translation);
  button.addEventListener('pointerenter', (event) => {
    if (event.pointerType === 'mouse') showPlace(place);
  });
  button.addEventListener('focus', () => showPlace(place));
  button.addEventListener('click', () => {
    showPlace(place);
    if (window.matchMedia('(max-width: 850px)').matches) {
      detail.scrollIntoView({ block: 'nearest' });
    }
  });
  return button;
}

for (const place of places) {
  const marker = placeButton(place, 'world-pin');
  marker.style.left = `${place.x}%`;
  marker.style.top = `${place.y}%`;
  const item = placeButton(place, 'world-index-item');
  place.controls = [marker, item];
  map.append(marker);
  directory.append(item);
}

showPlace(places[1]);
