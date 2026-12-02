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
      {
        text: '그럼 이번 주에 볼까? 내가 연락할게.', name: '다예', title: '다예를 닮았어요.',
        description: '보고 싶다는 말을 먼저 날짜와 약속으로 바꾸는 편이에요.',
        friendBehavior: '다예는 친구에게 먼저 말을 걸고, 같이 할 일을 제안해요.',
        friendQuestion: '아직 어색할 때 먼저 말을 걸어준 친구가 있나요?',
        portrait: 'daye.webp', stamp: 'stamps/daye.png',
      },
      {
        text: '전에 가고 싶다던 그 카페, 기억나. 거기 갈까?', name: '세나', title: '세나를 닮았어요.',
        description: '친구가 무심코 한 말을 기억해 뒀다가 꺼내는 편이에요.',
        friendBehavior: '세나는 친구가 무심코 한 말도 기억해뒀다가, 필요한 날에 슬쩍 챙겨줘요.',
        friendQuestion: '내가 무심코 한 말을 기억해줘서 고마웠던 친구가 있나요?',
        portrait: 'sena.webp', stamp: 'stamps/sena.png',
      },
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
      {
        text: '잠깐, 몇 시에 시작하는지 볼게!', name: '유나', title: '유나를 닮았어요.',
        description: '함께 즐길 순간을 놓치지 않게 시작 시간을 먼저 챙기는 편이에요.',
        friendBehavior: '유나는 친구가 불안해하면 뭐가 걱정되는지 하나씩 같이 살펴봐요.',
        friendQuestion: '막막할 때 뭐부터 하면 좋을지 같이 정리해준 친구가 있나요?',
        portrait: 'yuna.webp', stamp: 'stamps/yuna.png',
      },
      {
        text: '들린다! 일단 가까이 가보자.', name: '리나', title: '리나를 닮았어요.',
        description: '재밌는 소리가 들리면 친구와 한발 먼저 다가가는 편이에요.',
        friendBehavior: '리나는 친구가 망설일 때 “일단 같이 해보자” 하고 가볍게 손을 내밀어요.',
        friendQuestion: '망설이던 일을 ‘같이 해보자’며 먼저 손 내민 친구가 있나요?',
        portrait: 'rina.webp', stamp: 'stamps/rina.png',
      },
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
      {
        text: '좋아. 나 아까부터 너한테 할 얘기 있었어!', name: '리아', title: '리아를 닮았어요.',
        description: '친구와 조금 더 걸으며 아껴 둔 이야기를 꺼내는 편이에요.',
        friendBehavior: '리아는 사소한 일도 친구에게 들려주고 싶어 해요.',
        friendQuestion: '별일도 아닌데 제일 먼저 얘기해주고 싶은 친구가 있나요?',
        portrait: 'lia.webp', stamp: 'stamps/lia.png',
      },
      {
        text: '응. 잠깐 뒤돌아봐, 지금 빛이 딱 예뻐.', name: '서우', title: '서우를 닮았어요.',
        description: '평범한 귀갓길에도 친구에게 닿은 예쁜 빛을 알아보는 편이에요.',
        friendBehavior: '서우는 친구의 이야기를 가만히 듣고, 작은 표정 변화도 잘 알아차려요.',
        friendQuestion: '내가 괜찮다고 했는데도 한 번 더 물어봐 준 친구가 있나요?',
        portrait: 'seowoo.webp', stamp: 'stamps/seowoo.png',
      },
    ],
  },
};

const items = [
  { id: 'alarm', label: '알람시계', pair: 'A' },
  { id: 'coffee', label: '커피', pair: 'A' },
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
const chatBody = conversation.querySelector('.chat-body');
const bagImage = packing.querySelector('.bag img');
const resultInterlude = document.querySelector('#result-interlude');
const interludeTitle = document.querySelector('#interlude-title');
const result = document.querySelector('#result');
const scenes = [packing, pairIntro, conversation, resultInterlude, result];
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
const resultDescription = document.querySelector('#description');
const friendBehavior = document.querySelector('#friend-behavior');
const friendQuestion = document.querySelector('#friend-question');
const bookInstruction = document.querySelector('#book-instruction');
const portrait = document.querySelector('#portrait');
const stampArt = document.querySelector('#stamp-art');
const stampInstruction = document.querySelector('#stamp-instruction');
const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)');
const preparedImages = new Map();
let phase = 'packing';
let runId = 0;
let idleTimer;
let packingMotion;
let sceneEntrance;
let sceneExit;
let questionIndex = 0;
let secondOptionVotes = 0;

function showScene(scene, heading) {
  const entering = scene.hidden;
  sceneExit?.cancel();
  sceneExit = null;
  for (const section of scenes) {
    section.hidden = section !== scene;
  }
  if (pageNumber.textContent !== scene.dataset.page) {
    pageNumber.textContent = scene.dataset.page;
  }
  if (entering && !reduceMotion.matches && scene !== result) {
    sceneEntrance?.cancel();
    sceneEntrance = fadeContent(scene);
  }
  heading.focus({ preventScroll: true });
  if (entering || scene === packing) window.scrollTo(0, 0);
}

function fadeContent(element) {
  return element.animate([{ opacity: 0 }, { opacity: 1 }], {
    duration: 240, easing: 'ease-out',
  });
}

function fadeOut(element) {
  if (reduceMotion.matches) return Promise.resolve();
  const opacity = getComputedStyle(element).opacity;
  sceneEntrance?.cancel();
  sceneExit?.cancel();
  sceneExit = element.animate([{ opacity }, { opacity: 0 }], {
    duration: 190, easing: 'ease-in-out', fill: 'forwards',
  });
  return sceneExit.finished.catch(() => {});
}

function prepareImage(path) {
  if (preparedImages.has(path)) return;
  const image = new Image();
  image.src = path;
  preparedImages.set(path, image);
  image.decode?.().catch(() => {});
}

async function packItem(button, item, updateHistory = true) {
  if (phase !== 'packing') return;
  const pair = pairs[item.pair];
  for (const reply of pair.replies) {
    prepareImage(assetRoot + reply.portrait);
    prepareImage(assetRoot + reply.stamp);
  }
  prepareImage(result.querySelector('.stamp-card-preview img').getAttribute('src'));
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
  await motion.travel.finished.catch(() => {});
  if (packingMotion !== motion) return;
  await fadeOut(packing);
  if (packingMotion !== motion) return;

  showQuestion(pair);
  clearPackingMotion();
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
  ], { duration: 400, fill: 'forwards' });
  packingMotion = { button, flight, travel };
  return packingMotion;
}

function clearPackingMotion() {
  if (!packingMotion) return;
  packingMotion.travel.cancel();
  packingMotion.flight.remove();
  packingMotion.button.classList.remove('is-packing');
  packing.removeAttribute('inert');
  packingMotion = null;
}

function showQuestion(pair) {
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
    answer.addEventListener('click', () => sendReply(pair, index, option, answer));
    repliesList.append(answer);
  }
  phase = 'chat';
  showScene(conversation, friendMessage);
  chatThread.scrollTop = chatThread.scrollHeight;
  if (questionIndex > 0 && !reduceMotion.matches) {
    sceneEntrance = fadeContent(chatBody);
  }
}

async function sendReply(pair, index, option, answer) {
  if (phase !== 'chat') return;
  phase = 'sending';
  const currentRun = runId;
  const hasReply = questionIndex < pair.followUps.length;
  const playsMotion = !reduceMotion.matches;
  secondOptionVotes += index;
  answer.classList.add('is-chosen');
  sentMessage.textContent = option;
  myMessage.hidden = false;
  typingMessage.hidden = !hasReply || !playsMotion;
  replyStatus.textContent = typingMessage.hidden ? '답장을 보냈어요.' : '친구가 입력 중이에요.';
  repliesList.setAttribute('inert', '');
  chatThread.scrollTop = chatThread.scrollHeight;
  if (playsMotion) {
    await new Promise(resolve => setTimeout(resolve, hasReply ? 570 : 140));
    if (currentRun !== runId) return;
    await fadeOut(hasReply ? chatBody : conversation);
  }

  if (currentRun !== runId) return;
  if (hasReply) {
    archiveExchange();
    questionIndex += 1;
    showQuestion(pair);
    return;
  }

  const reply = pair.replies[secondOptionVotes >= 2 ? 1 : 0];
  if (!reduceMotion.matches) {
    phase = 'revealing';
    showScene(resultInterlude, interludeTitle);
    await new Promise(resolve => setTimeout(resolve, 540));
    if (currentRun !== runId) return;
    await fadeOut(resultInterlude);
    if (currentRun !== runId) return;
  }
  showResult(pair, reply);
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
  stampArt.src = assetRoot + reply.stamp;
  stampArt.alt = `${reply.name} 도장 도안`;
  resultTitle.textContent = reply.title;
  resultDescription.textContent = reply.description;
  friendBehavior.textContent = reply.friendBehavior;
  friendQuestion.textContent = reply.friendQuestion;
  bookInstruction.textContent = `${reply.name}의 이야기가 궁금하시다면 왼쪽의 ${pair.book}를 펼쳐 보세요.`;
  stampInstruction.textContent = `${reply.name} 도장`;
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
  sceneEntrance?.cancel();
  sceneExit?.cancel();
  sceneExit = null;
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
  resultDescription.textContent = '';
  friendBehavior.textContent = '';
  friendQuestion.textContent = '';
  bookInstruction.textContent = '';
  stampInstruction.textContent = '';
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
  if (location.hash === hash) return;
  history[replace ? 'replaceState' : 'pushState'](null, '', hash || location.pathname + location.search);
  transitionRoute();
}

async function transitionRoute() {
  const currentRun = ++runId;
  phase = 'navigating';
  clearTimeout(idleTimer);
  clearPackingMotion();
  const currentScene = scenes.find(scene => !scene.hidden);
  if (currentScene && !reduceMotion.matches) await fadeOut(currentScene);
  if (currentRun !== runId) return;
  showRoute();
  if (currentScene && !currentScene.hidden && !reduceMotion.matches) {
    sceneEntrance = fadeContent(currentScene);
  }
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
window.addEventListener('popstate', transitionRoute);
showRoute({ focus: Boolean(location.hash) });
