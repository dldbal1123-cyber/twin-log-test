const assetRoot = 'assets/exhibition/';
const idleTimeoutMs = 60_000;

const pairs = {
  A: {
    theme: 'amber',
    book: '주황색 PAIR A',
    message: '우리 진짜 오랜만이다. 조만간 보자!',
    followUps: [
      { message: '카페 가면 뭐 마실까?', options: ['메뉴 보내줄게. 가기 전에 같이 골라보자!', '너 지난번에 마신 바닐라라떼 또 먹고 싶댔잖아.'] },
      { message: '다음엔 이렇게 오래 못 보지 말자.', options: ['좋아. 우리 다음 만남도 지금 정해둘까?', '응. 전에 같이 보자고 했던 영화도 아직 기억해.'] },
    ],
    replies: [
      { text: '그럼 이번 주에 볼까? 내가 연락할게.', name: '다예', title: '다예를 닮았어요.', description: '보고 싶다는 말을 먼저 날짜와 약속으로 바꾸는 편이에요.', portrait: 'daye.webp' },
      { text: '전에 가고 싶다던 그 카페, 기억나. 거기 갈까?', name: '세나', title: '세나를 닮았어요.', description: '친구가 무심코 한 말을 기억해 뒀다가 꺼내는 편이에요.', portrait: 'sena.webp' },
    ],
  },
  B: {
    theme: 'blue',
    book: '노란색 PAIR B',
    message: '저기서 공연하나 봐. 우리도 가볼까?',
    followUps: [
      { message: '사람이 많네. 어디서 볼까?', options: ['뒤쪽에 무대 잘 보이는 자리가 있는지 볼게.', '저쪽에서 소리 잘 들린다! 저리로 가보자.'] },
      { message: '공연 끝나면 뭐 할까?', options: ['막차 시간 먼저 보고, 남는 시간에 뭐 할지 정하자.', '저 골목에 불 켜진 가게 있던데, 같이 가볼래?'] },
    ],
    replies: [
      { text: '잠깐, 몇 시에 시작하는지 볼게!', name: '유나', title: '유나를 닮았어요.', description: '함께 즐길 순간을 놓치지 않게 시작 시간을 먼저 챙기는 편이에요.', portrait: 'yuna.webp' },
      { text: '들린다! 일단 가까이 가보자.', name: '리나', title: '리나를 닮았어요.', description: '재밌는 소리가 들리면 친구와 한발 먼저 다가가는 편이에요.', portrait: 'rina.webp' },
    ],
  },
  C: {
    theme: 'rose',
    book: '분홍색 PAIR C',
    message: '집에 가기 아쉽다. 한 정거장만 더 걸을래?',
    followUps: [
      { message: '오늘 뭐가 제일 기억에 남아?', options: ['우리 아까 동시에 같은 말 하고 빵 터졌을 때!', '가게 불빛이 너 얼굴에 비쳤을 때. 사진 찍어둘걸.'] },
      { message: '벌써 정류장이네. 다음에 또 걸을까?', options: ['좋아! 다음엔 내가 새로 생긴 데 데려가 줄게.', '응. 다음에도 가로등 켜질 때쯤 만나자.'] },
    ],
    replies: [
      { text: '좋아. 나 아까부터 너한테 할 얘기 있었어!', name: '리아', title: '리아를 닮았어요.', description: '친구와 조금 더 걸으며 아껴 둔 이야기를 꺼내는 편이에요.', portrait: 'lia.webp' },
      { text: '응. 잠깐 뒤돌아봐, 지금 빛이 딱 예뻐.', name: '서우', title: '서우를 닮았어요.', description: '평범한 귀갓길에도 친구에게 닿은 예쁜 빛을 알아보는 편이에요.', portrait: 'seowoo.webp' },
    ],
  },
};

const items = [
  { id: 'alarm', label: '알람시계', pair: 'A' },
  { id: 'coffee', label: '식은 커피잔', pair: 'A' },
  { id: 'diary', label: '다이어리', pair: 'B' },
  { id: 'earphones', label: '이어폰', pair: 'B' },
  { id: 'lipstick', label: '립스틱', pair: 'C' },
  { id: 'camera', label: '필름카메라', pair: 'C' },
];

const packing = document.querySelector('#packing');
const packingTitle = document.querySelector('#packing-title');
const packingPair = document.querySelector('#packing-pair');
const pairIntro = document.querySelector('#pair-intro');
const pairsTitle = document.querySelector('#pairs-title');
const villageLink = document.querySelector('#village-link');
const pairsLink = document.querySelector('#pairs-link');
const pageNumber = document.querySelector('#page-number');
const conversation = document.querySelector('#conversation');
const bagImage = packing.querySelector('.bag img');
const result = document.querySelector('#result');
const itemsList = document.querySelector('#items');
const repliesList = document.querySelector('#replies');
const chatProgress = document.querySelector('#chat-progress');
const chatThread = document.querySelector('#chat-thread');
const chatHistory = document.querySelector('#chat-history');
const chatProfileArt = document.querySelector('#chat-profile-art');
const chatPairName = document.querySelector('#chat-pair-name');
const chatPairLabel = document.querySelector('#chat-pair-label');
const chatItemArt = document.querySelector('#chat-item-art');
const chatItemLabel = document.querySelector('#chat-item-label');
const friendMessage = document.querySelector('#friend-message');
const myMessage = document.querySelector('#my-message');
const sentMessage = document.querySelector('#sent-message');
const typingMessage = document.querySelector('#typing-message');
const replyStatus = document.querySelector('#reply-status');
const resultTitle = document.querySelector('#result-title');
const bookInstruction = document.querySelector('#book-instruction');
const portrait = document.querySelector('#portrait');
const stampArt = document.querySelector('#stamp-art');
const stampSymbol = document.querySelector('#stamp-symbol');
const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)');
let phase = 'packing';
let runId = 0;
let idleTimer;
let packingMotion;
let questionIndex = 0;
let secondOptionVotes = 0;

function showScene(scene, heading, outgoing = null) {
  const returnToPacking = scene === packing && packing.hidden;
  for (const section of [packing, pairIntro, conversation, result]) {
    section.hidden = section !== scene && section !== outgoing;
  }
  if (pageNumber.textContent !== scene.dataset.page) {
    pageNumber.textContent = scene.dataset.page;
  }
  if (returnToPacking && !reduceMotion.matches) {
    packing.animate([{ opacity: 0 }, { opacity: 1 }], {
      duration: 180,
      easing: 'ease-out',
    });
  }
  heading.focus({ preventScroll: true });
  if (!outgoing) window.scrollTo(0, 0);
}

async function packItem(button, item, updateHistory = true) {
  if (phase !== 'packing') return;
  const pair = pairs[item.pair];
  if (updateHistory) {
    history.pushState(null, '', `#scene-${item.id}`);
  }

  conversation.dataset.theme = pair.theme;
  chatProfileArt.src = `${assetRoot}pair-${item.pair.toLowerCase()}-art.webp`;
  chatPairName.textContent = pair.replies.map(reply => reply.name).join(' · ');
  chatPairLabel.textContent = `PAIR ${item.pair}`;
  chatItemArt.src = button.querySelector('img').src;
  chatItemLabel.textContent = item.label;
  if (!updateHistory || reduceMotion.matches) {
    showQuestion(pair);
    return;
  }

  phase = 'packing-item';
  const motion = startPackingMotion(button);
  await new Promise(resolve => setTimeout(resolve, 325));
  if (packingMotion !== motion) return;

  showQuestion(pair, packing);
  motion.animations.push(
    packing.animate([{ opacity: 1 }, { opacity: 0 }], {
      duration: 195, easing: 'ease-out', fill: 'forwards',
    }),
    conversation.animate([
      { opacity: 0, transform: 'translateY(6px)' },
      { opacity: 1, transform: 'translateY(0)' },
    ], { delay: 42, duration: 175, easing: 'ease-out', fill: 'both' }),
  );
  await Promise.allSettled(motion.animations.map(animation => animation.finished));
  if (packingMotion !== motion) return;

  packing.hidden = true;
  clearPackingMotion();
  window.scrollTo(0, 0);
}

function startPackingMotion(button) {
  const image = button.querySelector('img');
  const source = image.getBoundingClientRect();
  const bag = bagImage.getBoundingClientRect();
  const flight = image.cloneNode();
  flight.className = 'flying-item';
  flight.setAttribute('aria-hidden', 'true');
  Object.assign(flight.style, {
    left: `${source.left}px`,
    top: `${source.top}px`,
    width: `${source.width}px`,
    height: `${source.height}px`,
  });
  document.body.append(flight);
  button.classList.add('is-packing');
  packing.setAttribute('inert', '');
  const x = bag.left + bag.width * .48 - (source.left + source.width / 2);
  const y = bag.top + bag.height * .46 - (source.top + source.height / 2);
  const travel = flight.animate([
    { transform: 'translate(0, 0) scale(1)', opacity: 1, easing: 'ease-out' },
    { transform: `translate(${x * .62}px, ${y * .66 - 24}px) rotate(-12deg) scale(.86)`, offset: .61 },
    { transform: `translate(${x}px, ${y - 8}px) rotate(-5deg) scale(.47)`, opacity: 1, offset: .81 },
    { transform: `translate(${x}px, ${y + 14}px) scale(.17)`, opacity: 0 },
  ], { duration: 435, fill: 'forwards' });
  packingMotion = { button, flight, animations: [travel] };
  return packingMotion;
}

function clearPackingMotion() {
  if (!packingMotion) return;
  for (const animation of packingMotion.animations) animation.cancel();
  packingMotion.flight.remove();
  packingMotion.button.classList.remove('is-packing');
  packing.removeAttribute('inert');
  packingMotion = null;
}

function showQuestion(pair, outgoing = null) {
  const question = questionIndex === 0
    ? { message: pair.message, options: pair.replies.map(reply => reply.text) }
    : pair.followUps[questionIndex - 1];
  chatProgress.textContent = `${questionIndex + 1} / ${pair.followUps.length + 1}`;
  friendMessage.textContent = question.message;
  myMessage.hidden = true;
  typingMessage.hidden = true;
  sentMessage.textContent = '';
  replyStatus.textContent = '';
  repliesList.removeAttribute('inert');
  repliesList.replaceChildren();
  for (const [index, option] of question.options.entries()) {
    const answer = document.createElement('button');
    answer.type = 'button';
    answer.textContent = option;
    answer.addEventListener('click', () => sendReply(pair, index, option));
    repliesList.append(answer);
  }
  phase = 'chat';
  showScene(conversation, friendMessage, outgoing);
  chatThread.scrollTop = chatThread.scrollHeight;
  if (questionIndex > 0 && !reduceMotion.matches) {
    friendMessage.animate([
      { opacity: 0, transform: 'translateY(5px)' },
      { opacity: 1, transform: 'translateY(0)' },
    ], { duration: 260, easing: 'ease-out' });
  }
}

async function sendReply(pair, index, option) {
  if (phase !== 'chat') return;
  phase = 'sending';
  const currentRun = runId;
  const hasReply = questionIndex < pair.followUps.length;
  const playsMotion = !reduceMotion.matches;
  secondOptionVotes += index;
  sentMessage.textContent = option;
  myMessage.hidden = false;
  typingMessage.hidden = !hasReply || !playsMotion;
  replyStatus.textContent = typingMessage.hidden ? '답장을 보냈어요.' : '친구가 입력 중이에요.';
  repliesList.setAttribute('inert', '');
  chatThread.scrollTop = chatThread.scrollHeight;
  if (playsMotion) {
    await new Promise(resolve => setTimeout(resolve, hasReply ? 760 : 520));
  }

  if (currentRun !== runId) return;
  if (hasReply) {
    archiveExchange();
    questionIndex += 1;
    showQuestion(pair);
    return;
  }

  showResult(pair, pair.replies[secondOptionVotes >= 2 ? 1 : 0]);
}

function archiveExchange() {
  const exchange = document.createElement('li');
  exchange.className = 'chat-exchange';
  for (const bubble of [friendMessage, sentMessage]) {
    const message = bubble.parentElement.cloneNode(false);
    message.removeAttribute('id');
    message.append(bubble.previousElementSibling.cloneNode(true));
    const archivedBubble = document.createElement('p');
    archivedBubble.className = bubble.className;
    archivedBubble.textContent = bubble.textContent;
    message.append(archivedBubble);
    exchange.append(message);
  }
  chatHistory.append(exchange);
}

function showResult(pair, reply) {
  result.dataset.theme = pair.theme;
  portrait.src = assetRoot + reply.portrait;
  portrait.alt = `${reply.name} 전신 원화`;
  stampArt.hidden = !reply.stamp;
  stampSymbol.hidden = Boolean(reply.stamp);
  if (reply.stamp) {
    stampArt.src = assetRoot + reply.stamp;
    stampArt.alt = `${reply.name} 도장 도안`;
  }
  resultTitle.textContent = reply.title;
  document.querySelector('#description').textContent = reply.description;
  bookInstruction.textContent = `${reply.name}의 이야기가 궁금하시다면 왼쪽의 ${pair.book}를 펼쳐 보세요.`;
  document.querySelector('#stamp-instruction').textContent = `옆 체험존에서 ${reply.name} 도장을 찍어 보세요.`;
  phase = 'result';
  showScene(result, resultTitle);
}

for (const item of items) {
  const button = document.createElement('button');
  button.type = 'button';
  button.className = 'item';
  button.dataset.item = item.id;
  button.dataset.pair = item.pair;
  const image = document.createElement('img');
  image.src = `${assetRoot}print/${item.id}.png`;
  image.width = 144;
  image.height = 144;
  image.alt = '';
  const icon = document.createElement('span');
  icon.className = 'item-icon';
  icon.append(image);
  const label = document.createElement('span');
  label.textContent = item.label;
  button.append(icon, label);
  button.addEventListener('click', () => packItem(button, item));
  itemsList.append(button);
}

function clearExperience() {
  clearTimeout(idleTimer);
  runId += 1;
  clearPackingMotion();
  chatHistory.replaceChildren();
  phase = 'packing';
  questionIndex = 0;
  secondOptionVotes = 0;
  chatProgress.textContent = '';
  friendMessage.textContent = '';
  for (const animation of friendMessage.getAnimations()) animation.cancel();
  repliesList.replaceChildren();
  myMessage.hidden = true;
  typingMessage.hidden = true;
  sentMessage.textContent = '';
  replyStatus.textContent = '';
  resultTitle.textContent = '';
  document.querySelector('#description').textContent = '';
  bookInstruction.textContent = '';
  document.querySelector('#stamp-instruction').textContent = '';
  portrait.removeAttribute('src');
  stampArt.removeAttribute('src');
}

function showRoute({ focus = true } = {}) {
  clearExperience();
  const route = location.hash.slice(1);
  const showPairs = route === 'pairs';
  const [activeLink, inactiveLink] = showPairs ? [pairsLink, villageLink] : [villageLink, pairsLink];
  activeLink.setAttribute('aria-current', 'page');
  inactiveLink.removeAttribute('aria-current');

  if (showPairs) {
    showScene(pairIntro, pairsTitle);
    armIdleTimer();
    return;
  }

  const pairMatch = /^pair-([abc])$/.exec(route);
  const pairId = pairMatch?.[1].toUpperCase();
  const sceneItem = items.find(item => route === `scene-${item.id}`);
  packingPair.hidden = !pairId;
  packingPair.textContent = pairId ? pairs[pairId].replies.map(reply => reply.name).join(' × ') : '';
  itemsList.classList.toggle('filtered', Boolean(pairId));
  for (const button of itemsList.children) {
    button.hidden = Boolean(pairId && button.dataset.pair !== pairId);
  }

  if (sceneItem) {
    packItem(itemsList.querySelector(`[data-item="${sceneItem.id}"]`), sceneItem, false);
  } else if (focus) {
    showScene(packing, packingTitle);
  }
  armIdleTimer();
}

function changeRoute(hash, replace = false) {
  if (location.hash !== hash) {
    history[replace ? 'replaceState' : 'pushState'](null, '', hash || location.pathname + location.search);
  }
  showRoute();
}

function resetExperience() {
  changeRoute('', true);
}

function armIdleTimer() {
  clearTimeout(idleTimer);
  if (location.hash) idleTimer = setTimeout(resetExperience, idleTimeoutMs);
}

document.querySelector('#restart').addEventListener('click', resetExperience);
document.addEventListener('click', event => {
  const link = event.target.closest('a[data-route]');
  if (link && event.button === 0 && !event.metaKey && !event.ctrlKey && !event.altKey && !event.shiftKey) {
    event.preventDefault();
    changeRoute(link.hash);
    return;
  }
  armIdleTimer();
});
window.addEventListener('popstate', () => showRoute());
showRoute({ focus: Boolean(location.hash) });
