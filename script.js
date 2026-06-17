// クイズの問題データ
const questions = [
  {
    question: '日本の国鳥として指定されている鳥はどれですか？',
    choices: ['鶴（ツル）', '雉（キジ）', '鷹（タカ）', '鷺（サギ）'],
    correctIndex: 1,
    explanation: '雉（キジ）は1947年に日本の国鳥として指定されました。「ももたろう」などの昔話にも登場します。'
  },
  {
    question: '富士山の標高として正しいものはどれですか？',
    choices: ['3,500m', '3,200m', '3,776m', '4,000m'],
    correctIndex: 2,
    explanation: '富士山の標高は3,776mで、日本最高峰です。静岡県と山梨県の県境に位置しています。'
  },
  {
    question: '日本で最も流域面積が広い川はどれですか？',
    choices: ['信濃川', '利根川', '荒川', '淀川'],
    correctIndex: 1,
    explanation: '利根川の流域面積は約16,840km²で日本最大です。「坂東太郎」とも呼ばれています。'
  },
  {
    question: '光の速さ（真空中）はおよそ秒速何kmですか？',
    choices: ['約3万km', '約30万km', '約3,000km', '約300万km'],
    correctIndex: 1,
    explanation: '光の速さは真空中でおよそ秒速30万km（約29万9,792km）です。宇宙で最速とされています。'
  },
  {
    question: '世界で最も高い山（標高）はどれですか？',
    choices: ['K2', 'エベレスト', 'モンブラン', 'マッキンリー'],
    correctIndex: 1,
    explanation: 'エベレスト（標高8,848m）はヒマラヤ山脈にある世界最高峰です。ネパール語では「サガルマータ」とも呼ばれます。'
  },
  {
    question: '太陽系で最も大きな惑星はどれですか？',
    choices: ['土星', '木星', '天王星', '海王星'],
    correctIndex: 1,
    explanation: '木星は太陽系最大の惑星で、直径は地球の約11倍です。表面には「大赤斑」と呼ばれる巨大な嵐があります。'
  },
  {
    question: '日本の都道府県はいくつありますか？',
    choices: ['45', '46', '47', '48'],
    correctIndex: 2,
    explanation: '日本は1都（東京）・1道（北海道）・2府（大阪・京都）・43県の合計47都道府県で構成されています。'
  },
  {
    question: '人間の体で最も大きな器官はどれですか？',
    choices: ['肝臓', '肺', '心臓', '皮膚'],
    correctIndex: 3,
    explanation: '皮膚は体の表面を覆う器官で、面積は約1.6m²、重さは約3kgあり、人体で最も大きな器官です。'
  },
  {
    question: '水の化学式として正しいものはどれですか？',
    choices: ['H₂O₂', 'HO', 'H₂O', 'H₃O'],
    correctIndex: 2,
    explanation: '水の化学式はH₂Oです。水素（H）が2個と酸素（O）が1個で構成されています。H₂O₂は過酸化水素です。'
  },
  {
    question: '現在の日本国憲法が施行されたのはいつですか？',
    choices: ['1945年5月3日', '1946年5月3日', '1947年5月3日', '1948年5月3日'],
    correctIndex: 2,
    explanation: '日本国憲法は1946年11月3日に公布され、翌1947年5月3日に施行されました。5月3日は「憲法記念日」として祝日になっています。'
  }
];

// 状態管理
let currentIndex = 0;
let score = 0;

// DOM要素の取得
const startScreen     = document.getElementById('startScreen');
const quizScreen      = document.getElementById('quizScreen');
const resultScreen    = document.getElementById('resultScreen');
const progressText    = document.getElementById('progressText');
const progressFill    = document.getElementById('progressFill');
const questionText    = document.getElementById('questionText');
const choicesContainer = document.getElementById('choicesContainer');
const feedback        = document.getElementById('feedback');
const feedbackText    = document.getElementById('feedbackText');
const explanationText = document.getElementById('explanationText');
const nextBtn         = document.getElementById('nextBtn');
const scoreNum        = document.getElementById('scoreNum');
const scoreLabel      = document.getElementById('scoreLabel');
const resultMessage   = document.getElementById('resultMessage');

// スタートボタン
document.getElementById('startBtn').addEventListener('click', startQuiz);

// もう一度ボタン
document.getElementById('retryBtn').addEventListener('click', startQuiz);

// 次の問題ボタン
nextBtn.addEventListener('click', () => {
  currentIndex++;
  if (currentIndex < questions.length) {
    showQuestion();
  } else {
    showResult();
  }
});

// クイズ開始
function startQuiz() {
  currentIndex = 0;
  score = 0;
  showScreen(quizScreen);
  showQuestion();
}

// 問題を表示する
function showQuestion() {
  const q = questions[currentIndex];

  // プログレスバーを更新
  progressText.textContent = `問題 ${currentIndex + 1} / ${questions.length}`;
  progressFill.style.width = `${((currentIndex) / questions.length) * 100}%`;

  // 問題文を表示
  questionText.textContent = q.question;

  // 選択肢を生成
  choicesContainer.innerHTML = '';
  q.choices.forEach((choice, index) => {
    const btn = document.createElement('button');
    btn.className = 'choice-btn';
    btn.textContent = choice;
    btn.addEventListener('click', () => selectAnswer(index));
    choicesContainer.appendChild(btn);
  });

  // フィードバックを非表示にリセット
  feedback.className = 'feedback hidden';
  feedbackText.textContent = '';
  explanationText.textContent = '';

  // 最後の問題ではボタンのラベルを変える
  nextBtn.textContent = currentIndex === questions.length - 1 ? '結果を見る' : '次の問題へ';
}

// 回答を選択したときの処理
function selectAnswer(selectedIndex) {
  const q = questions[currentIndex];
  const choiceBtns = choicesContainer.querySelectorAll('.choice-btn');
  const isCorrect = selectedIndex === q.correctIndex;

  if (isCorrect) score++;

  // 全ボタンを無効化してフィードバックを色で示す
  choiceBtns.forEach((btn, index) => {
    btn.disabled = true;
    if (index === q.correctIndex) {
      btn.classList.add('correct');
    } else if (index === selectedIndex && !isCorrect) {
      btn.classList.add('wrong');
    }
  });

  // フィードバックメッセージを表示
  feedback.classList.remove('hidden', 'is-correct', 'is-wrong');
  if (isCorrect) {
    feedback.classList.add('is-correct');
    feedbackText.textContent = '⭕ 正解！';
  } else {
    feedback.classList.add('is-wrong');
    feedbackText.textContent = `❌ 不正解… 正解は「${q.choices[q.correctIndex]}」です。`;
  }
  explanationText.textContent = q.explanation;
}

// 結果を表示する
function showResult() {
  const total = questions.length;
  scoreNum.textContent = score;
  scoreLabel.textContent = `/ ${total}問正解`;

  // スコアに応じてメッセージを変える
  if (score === total) {
    resultMessage.textContent = '素晴らしい！全問正解です！知識の幅が広いですね。';
  } else if (score >= Math.ceil(total * 0.6)) {
    resultMessage.textContent = `合格ラインクリア！あと${total - score}問で満点です。\nもう一度挑戦してみましょう！`;
  } else {
    resultMessage.textContent = 'まだまだこれから！復習してもう一度チャレンジしてみましょう。';
  }

  // プログレスバーを100%にして結果画面へ
  progressFill.style.width = '100%';
  showScreen(resultScreen);
}

// 画面を切り替える（フェードイン）
function showScreen(targetScreen) {
  [startScreen, quizScreen, resultScreen].forEach(screen => {
    screen.classList.add('hidden');
  });
  targetScreen.classList.remove('hidden');
}
