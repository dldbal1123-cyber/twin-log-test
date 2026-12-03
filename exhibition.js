const assetRoot = 'assets/exhibition/';
const idleTimeoutMs = 60_000;
const followUpNoticeMs = 1000;

const pairs = {
  A: {
    theme: 'amber',
    book: '주황색 PAIR A',
    characters: [
      {
        id: 'daye', name: '다예', friendshipType: '먼저 약속을 잡는 친구',
        description: '친구가 보고 싶으면 먼저 연락해서 만날 날을 정하고, 같이 할 일을 제안해요.',
        friendQuestion: '아직 어색할 때 먼저 말을 걸어준 친구가 있나요?',
        portrait: 'daye.webp', stamp: 'stamps/daye.png',
      },
      {
        id: 'sena', name: '세나', friendshipType: '작은 말까지 기억하는 친구',
        description: '친구가 무심코 한 말도 기억해 뒀다가, 필요한 날에 슬쩍 챙겨줘요.',
        friendQuestion: '내가 무심코 한 말을 기억해줘서 고마웠던 친구가 있나요?',
        portrait: 'sena.webp', stamp: 'stamps/sena.png',
      },
    ],
  },
  B: {
    theme: 'blue',
    book: '노란색 PAIR B',
    characters: [
      {
        id: 'yuna', name: '유나', friendshipType: '함께할 시간을 챙기는 친구',
        description: '함께 즐길 순간을 놓치지 않게 시작 시간을 먼저 챙겨요. 친구가 불안해하면 뭐가 걱정되는지 하나씩 같이 살펴봐요.',
        friendQuestion: '막막할 때 뭐부터 하면 좋을지 같이 정리해준 친구가 있나요?',
        portrait: 'yuna.webp', stamp: 'stamps/yuna.png',
      },
      {
        id: 'rina', name: '리나', friendshipType: '같이 한발 먼저 내딛는 친구',
        description: '재밌는 소리가 들리면 먼저 다가가요. 친구가 망설일 때는 “일단 같이 해보자” 하고 손을 내밀어요.',
        friendQuestion: '망설이던 일을 ‘같이 해보자’며 먼저 손 내민 친구가 있나요?',
        portrait: 'rina.webp', stamp: 'stamps/rina.png',
      },
    ],
  },
  C: {
    theme: 'rose',
    book: '분홍색 PAIR C',
    characters: [
      {
        id: 'lia', name: '리아', friendshipType: '일상의 이야기를 나누는 친구',
        description: '친구와 조금 더 걸으며, 사소한 일부터 아껴 둔 이야기까지 들려주는 편이에요.',
        friendQuestion: '별일도 아닌데 제일 먼저 얘기해주고 싶은 친구가 있나요?',
        portrait: 'lia.webp', stamp: 'stamps/lia.png',
      },
      {
        id: 'seowoo', name: '서우', friendshipType: '작은 순간을 알아보는 친구',
        description: '평범한 귀갓길에도 친구에게 닿은 예쁜 빛을 알아봐요. 친구 이야기를 가만히 듣다가 작은 표정 변화도 알아차려요.',
        friendQuestion: '내가 괜찮다고 했는데도 한 번 더 물어봐 준 친구가 있나요?',
        portrait: 'seowoo.webp', stamp: 'stamps/seowoo.png',
      },
    ],
  },
};

const characters = new Map(Object.entries(pairs).flatMap(([pairId, pair]) =>
  pair.characters.map(character => [character.id, { ...character, pairId }])
));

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
const bagImage = packing.querySelector('.bag img');
const result = document.querySelector('#result');
const scenes = [packing, pairIntro, conversation, result];
const itemsList = document.querySelector('#items');
const repliesList = document.querySelector('#replies');
const chatProgress = document.querySelector('#chat-progress');
const chatThread = document.querySelector('#chat-thread');
const chatHistory = document.querySelector('#chat-history');
const exchangeTemplate = document.querySelector('#chat-exchange-template');
const chatItemArt = document.querySelector('#chat-item-art');
const chatItemLabel = document.querySelector('#chat-item-label');
const replyStatus = document.querySelector('#reply-status');
const resultTitle = document.querySelector('#result-title');
const resultType = document.querySelector('#result-type');
const resultDescription = document.querySelector('#description');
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
let quiz;
let currentExchange;
let chatPairId;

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
  quiz = friendshipQuiz.createSession();
  const question = quiz.firstQuestion(item.id);
  for (const character of characters.values()) {
    prepareImage(assetRoot + character.portrait);
    prepareImage(assetRoot + character.stamp);
  }
  if (updateHistory) {
    history.pushState(null, '', `#scene-${item.id}`);
  }

  setChatTheme(item.pair);
  chatItemArt.src = button.querySelector('img').src;
  chatItemLabel.textContent = item.label;
  if (!updateHistory || reduceMotion.matches) {
    showQuestion(question);
    return;
  }

  phase = 'packing-item';
  const motion = startPackingMotion(button);
  await motion.travel.finished.catch(() => {});
  if (packingMotion !== motion) return;
  await fadeOut(packing);
  if (packingMotion !== motion) return;

  showQuestion(question);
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

function setChatTheme(pairId) {
  chatPairId = pairId;
  conversation.dataset.theme = pairs[pairId].theme;
}

function scrollToLatestMessage() {
  chatThread.scrollTop = chatThread.scrollHeight;
}

function showQuestion(question) {
  currentExchange?.querySelector('.incoming').removeAttribute('id');
  currentExchange = exchangeTemplate.content.firstElementChild.cloneNode(true);
  for (const message of currentExchange.children) {
    message.dataset.theme = conversation.dataset.theme;
  }
  const friendMessage = currentExchange.querySelector('.incoming');
  friendMessage.id = 'friend-message';
  friendMessage.textContent = question.message;
  chatHistory.append(currentExchange);

  chatProgress.textContent = `질문 ${quiz.answerCount + 1}`;
  replyStatus.textContent = '';
  repliesList.removeAttribute('inert');
  repliesList.replaceChildren();
  for (const option of question.options) {
    const answer = document.createElement('button');
    answer.type = 'button';
    answer.dataset.character = option.id;
    answer.textContent = option.text;
    answer.addEventListener('click', () => sendReply(option, answer));
    repliesList.append(answer);
  }
  phase = 'chat';
  if (conversation.hidden) {
    showScene(conversation, friendMessage);
  } else {
    friendMessage.focus({ preventScroll: true });
  }
  scrollToLatestMessage();
}

async function sendReply(option, answer) {
  if (phase !== 'chat') return;
  phase = 'sending';
  const currentRun = runId;
  const scrollPosition = chatThread.scrollTop;

  quiz.answer(option);
  const next = quiz.nextQuestion();
  const [leader, runnerUp] = quiz.ranking();
  answer.classList.add('is-chosen');
  currentExchange.querySelector('.outgoing').textContent = option.text;
  currentExchange.querySelector('.chat-message-mine').hidden = false;
  repliesList.setAttribute('inert', '');

  if (!next) {
    replyStatus.textContent = '답장을 보냈어요.';
    scrollToLatestMessage();
    await fadeOut(conversation);
    if (currentRun === runId) showResult(characters.get(leader.id));
    return;
  }

  const leaderPairId = characters.get(leader.id).pairId;
  if (leader.score > runnerUp.score && leaderPairId !== chatPairId) setChatTheme(leaderPairId);
  replyStatus.textContent = '당신의 우정 스타일을 조금 더 알아보고 있어요…';
  chatThread.scrollTop = scrollPosition;
  await new Promise(resolve => setTimeout(resolve, followUpNoticeMs));
  if (currentRun === runId) showQuestion(next);
}

function showResult(reply) {
  const pair = pairs[reply.pairId];
  result.dataset.theme = pair.theme;
  portrait.src = assetRoot + reply.portrait;
  portrait.alt = `${reply.name} 전신 원화`;
  stampArt.src = assetRoot + reply.stamp;
  stampArt.alt = `${reply.name} 도장 도안`;
  resultTitle.textContent = reply.name;
  resultType.textContent = reply.friendshipType;
  resultDescription.textContent = reply.description;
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
  quiz = null;
  currentExchange = null;
  chatPairId = null;
  chatProgress.textContent = '';
  repliesList.replaceChildren();
  replyStatus.textContent = '';
  resultTitle.textContent = '';
  resultType.textContent = '';
  resultDescription.textContent = '';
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
  packingPair.textContent = pairId ? pairs[pairId].characters.map(character => character.name).join(' × ') : '';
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
