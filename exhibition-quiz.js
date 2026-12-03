const friendshipQuiz = (() => {
  const maximumAnswers = 5;
  const clearLead = 2;

  const openers = {
    alarm: '이 알람시계 소리, 아침에 들으면 바로 깨겠다.',
    coffee: '커피 향 좋다. 덕분에 잠깐 쉬어 갈 수 있겠다.',
    diary: '고마워! 이 다이어리에 우리 같이 한 일도 적어야지.',
    earphones: '이어폰 고마워! 다음에 좋아하는 노래 같이 듣자.',
    lipstick: '립스틱 고마워! 이 색은 바르면 어떤 느낌일까?',
    camera: '필름카메라다! 우리 오늘 사진 한 장 남길까?',
  };

  const openingQuestion = {
    situation: 'difficult-message',
    message: '친구가 힘들다고 연락했어요. 나는 어떻게 하나요?',
    options: [
      {
        id: 'daye',
        text: '먼저 만나자고 연락하고, 가능한 시간을 같이 맞춰요.',
        evidence: { daye: 2, yuna: 1 },
      },
      {
        id: 'sena',
        text: '전에 좋아한다고 했던 간식을 챙겨줘요.',
        evidence: { sena: 2 },
      },
      {
        id: 'yuna',
        text: '뭐가 힘든지 묻고 할 일을 같이 정리해요.',
        evidence: { yuna: 2 },
      },
      {
        id: 'rina',
        text: '지금 바로 만나서 걷자고 하며 만날 곳을 제안해요.',
        evidence: { rina: 1, daye: 1 },
      },
      {
        id: 'lia',
        text: '친구 이야기를 먼저 듣고 나도 비슷한 일이 있었다고 말해요.',
        evidence: { lia: 2, seowoo: 1 },
      },
      {
        id: 'seowoo',
        text: '친구가 말을 꺼낼 때까지 곁에서 기다려요.',
        evidence: { seowoo: 2 },
      },
    ],
  };

  // Follow-ups offer only the two current leaders and add one point to the selected character.
  const followUps = [
    {
      situation: 'quiet-friend',
      message: '다 같이 놀러 갔는데 한 친구의 표정이 달라요. 나는 어떻게 하나요?',
      focus: ['lia', 'seowoo', 'sena'],
      choices: {
        rina: '답답하면 잠깐 같이 밖으로 나가자고 해요.',
        lia: '옆에 앉아 가벼운 이야기부터 꺼내요.',
        seowoo: '둘만 있을 때 조용히 무슨 일인지 물어봐요.',
        daye: '오늘 일정 중에 따로 얘기할 시간을 잡아요.',
        sena: '사람이 많으면 피곤하다던 걸 기억해 쉬어 가자고 해요.',
        yuna: '쉬어 갈 곳과 시간을 확인해서 알려줘요.',
      },
    },
    {
      situation: 'after-a-day-out',
      message: '친구와 즐거운 하루를 보내고 집에 왔어요. 친구에게 뭘 보내나요?',
      focus: ['lia', 'seowoo', 'daye'],
      choices: {
        sena: '친구가 눈여겨본 가게를 기억해 뒀다가 링크를 보내요.',
        seowoo: '친구다운 표정이 담긴 사진 한 장을 보내요.',
        daye: '오늘 좋았다고 말하고 다음에 만날 날을 물어봐요.',
        lia: '집에 가는 길에 떠오른 이야기까지 길게 보내요.',
        yuna: '다음에도 참고하도록 들른 곳과 시간을 정리해 보내요.',
        rina: '다음에 같이 해보고 싶은 새 활동을 보내요.',
      },
    },
    {
      situation: 'closed-shop',
      message: '친구와 가기로 한 가게가 문을 닫았어요. 나는 어떻게 하나요?',
      focus: ['daye', 'yuna', 'rina'],
      choices: {
        yuna: '가까운 곳 중 지금 열고 자리가 있는 가게를 찾아요.',
        rina: '골목을 같이 걸으며 눈에 띄는 곳에 들어가요.',
        daye: '친구에게 지금 어디로 갈지 먼저 제안해요.',
        sena: '친구가 가보고 싶다던 다른 가게를 떠올려요.',
        seowoo: '친구가 걸음을 멈추고 본 곳이 어딘지 살펴봐요.',
        lia: '이 동네에서 전에 겪은 재미있는 일부터 얘기해요.',
      },
    },
    {
      situation: 'birthday-gift',
      message: '친구의 생일이 다가와요. 무엇을 준비하고 싶나요?',
      focus: ['sena', 'lia', 'seowoo'],
      choices: {
        sena: '친구가 무심코 갖고 싶다고 했던 걸 준비해요.',
        seowoo: '친구가 편하게 웃고 있는 사진을 골라 인화해요.',
        lia: '함께 겪은 일들을 떠올리며 편지를 써요.',
        rina: '둘 다 처음 해 보는 체험을 선물해요.',
        yuna: '친구가 편한 시간에 식사할 수 있게 미리 예약해요.',
        daye: '같이 축하할 친구들에게 먼저 연락해요.',
      },
    },
    {
      situation: 'new-neighborhood',
      message: '친구와 처음 와 본 동네를 걷고 있어요. 어디로 발길이 가나요?',
      focus: ['rina', 'lia', 'seowoo'],
      choices: {
        lia: '전에 있었던 이야기가 떠오르는 길로 같이 걸어요.',
        rina: '낯선 골목이 눈에 띄면 일단 들어가 봐요.',
        seowoo: '친구가 색이나 빛을 오래 바라본 곳에 잠깐 멈춰요.',
        yuna: '돌아갈 시간 안에 다녀올 만한 길을 골라요.',
        daye: '친구에게 산책할 곳을 먼저 제안하고 바로 출발해요.',
        sena: '친구가 전부터 좋아하던 분위기의 길을 찾아요.',
      },
    },
    {
      situation: 'organizing-a-gathering',
      message: '친구들과 작은 모임을 열기로 했어요. 나는 어떤 일부터 하나요?',
      focus: ['daye', 'sena', 'lia'],
      choices: {
        daye: '친구들에게 먼저 연락해서 만날 날을 잡아요.',
        lia: '다 같이 웃으면서 얘기할 만한 거리를 준비해요.',
        sena: '친구들이 전에 좋다고 한 음식과 음악을 챙겨요.',
        seowoo: '편하게 머물 수 있는 자리를 찾아봐요.',
        rina: '모이면 즉석에서 같이 해볼 놀이를 제안해요.',
        yuna: '필요한 물건과 시간을 목록으로 정리해요.',
      },
    },
    {
      situation: 'first-workshop',
      message: '친구와 처음 해 보는 만들기 체험에 왔어요. 나는 어떻게 시작하나요?',
      focus: ['yuna', 'rina', 'seowoo'],
      choices: {
        rina: '재료 하나를 집어 들고 친구와 바로 시험해 봐요.',
        yuna: '설명서와 준비물을 살피고 순서를 맞춰요.',
        seowoo: '친구가 망설이는 부분을 살펴보고 같이 해봐요.',
        lia: '먼저 각자 어떤 걸 만들어 보고 싶은지 얘기해요.',
        daye: '친구에게 먼저 같이 할 부분을 제안해요.',
        sena: '친구가 좋아한다고 했던 색의 재료를 건네요.',
      },
    },
    {
      situation: 'looking-back',
      message: '친구와 보낸 한 해를 기념하고 싶어요. 나는 무엇을 하나요?',
      focus: ['daye', 'yuna', 'seowoo'],
      choices: {
        seowoo: '친구가 살짝 웃었던 평범한 순간들을 골라 사진첩을 만들어요.',
        daye: '친구에게 한 해를 기념할 모임을 제안해요.',
        yuna: '함께 해낸 일들을 날짜순으로 모아 기록해요.',
        sena: '친구가 올해 꼭 해보고 싶다던 일을 같이 해요.',
        rina: '서로 해 본 적 없는 일을 하나 골라 함께 해봐요.',
        lia: '함께 웃었던 이야기들을 기억나는 대로 들려줘요.',
      },
    },
    {
      situation: 'last-minute-invitation',
      message: '친구에게서 갑자기 같이 나가자는 연락이 왔어요. 나는 뭐라고 하나요?',
      focus: ['sena', 'lia', 'yuna'],
      choices: {
        yuna: '몇 시까지 함께할 수 있는지 확인해서 알려줘요.',
        sena: '친구가 전에 얘기한 곳으로 가는 건지 물어봐요.',
        lia: '마침 하고 싶던 얘기가 있었다며 반가워해요.',
        seowoo: '오늘 어떤 마음으로 나가고 싶어졌는지 물어봐요.',
        rina: '좋다면서 일단 밖으로 나가자고 해요.',
        daye: '바로 만날 시간과 장소를 제안해요.',
      },
    },
  ];

  function createSession() {
    const scores = new Map(openingQuestion.options.map(({ id }) => [id, 0]));
    const answers = [];
    let currentQuestion;

    function ranking() {
      const highestScore = Math.max(...scores.values());
      const tied = new Set([...scores].filter(([, score]) => score === highestScore).map(([id]) => id));
      // Favor the latest follow-up that actually offered both tied choices.
      const decidingAnswer = answers.length === maximumAnswers && tied.size > 1
        ? [...answers].reverse().find(({ id, question }) => question.adaptive && tied.has(id)
          && question.options.filter(option => tied.has(option.id)).length > 1)
        : undefined;
      // If a targeted answer cannot break the tie, use the most recent vote among the leaders.
      const lastVotes = new Map(answers.map(({ id }, index) => [id, index + 1]));
      const decidingId = decidingAnswer?.id;
      return [...scores].map(([id, score]) => ({ id, score })).sort((a, b) =>
        b.score - a.score
        || Number(b.id === decidingId) - Number(a.id === decidingId)
        || (lastVotes.get(b.id) ?? 0) - (lastVotes.get(a.id) ?? 0));
    }

    function setQuestion(template, options, message = template.message) {
      currentQuestion = { message, options, situation: template.situation, adaptive: Boolean(template.focus) };
      return currentQuestion;
    }

    function firstQuestion(itemId) {
      const opener = openers[itemId];
      const { message, options } = openingQuestion;
      return setQuestion(openingQuestion, options, opener ? `${opener}\n\n${message}` : message);
    }

    function answer(option) {
      if (!currentQuestion?.options.includes(option)) return;
      for (const [id, points] of Object.entries(option.evidence ?? { [option.id]: 1 })) {
        scores.set(id, scores.get(id) + points);
      }
      answers.push({ id: option.id, question: currentQuestion });
      currentQuestion = undefined;
    }

    function nextQuestion() {
      if (currentQuestion) return currentQuestion;
      if (answers.length === 0) return firstQuestion();
      const ranked = ranking();
      if (answers.length >= maximumAnswers || ranked[0].score - ranked[1].score >= clearLead) return null;

      const candidates = new Set(ranked.slice(0, 2).map(({ id }) => id));
      const asked = new Set(answers.map(({ question }) => question.situation));
      const unseen = followUps.filter(question => !asked.has(question.situation));
      const relevance = question => question.focus.filter(id => candidates.has(id)).length;
      unseen.sort((a, b) => relevance(b) - relevance(a));
      const question = unseen[0];
      const options = Object.entries(question.choices)
        .filter(([id]) => candidates.has(id))
        .map(([id, text]) => ({ id, text }));
      return setQuestion(question, options);
    }

    return { firstQuestion, answer, nextQuestion, ranking, get answerCount() { return answers.length; } };
  }

  return { createSession };
})();
