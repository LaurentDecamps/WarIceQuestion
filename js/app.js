(function () {
  const PSEUDO_KEY = 'warningcg-pseudo';

  const pseudoInput = document.getElementById('pseudo-input');
  const questionNumber = document.getElementById('question-number');
  const questionSubject = document.getElementById('question-subject');
  const questionText = document.getElementById('question-text');
  const answerInput = document.getElementById('answer-input');
  const validateBtn = document.getElementById('validate-btn');
  const sidebar = document.getElementById('sidebar');
  const sidebarToggle = document.getElementById('sidebar-toggle');
  const historyList = document.getElementById('history-list');

  let questions = [];
  let currentIndex = 0;
  let history = [];

  function shuffle(array) {
    const arr = [...array];
    for (let i = arr.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [arr[i], arr[j]] = [arr[j], arr[i]];
    }
    return arr;
  }

  function initPseudo() {
    const saved = localStorage.getItem(PSEUDO_KEY);
    pseudoInput.value = saved || PseudoGenerator.generatePseudo();
    pseudoInput.addEventListener('change', () => {
      const val = pseudoInput.value.trim();
      if (val) localStorage.setItem(PSEUDO_KEY, val);
    });
    pseudoInput.addEventListener('blur', () => {
      if (!pseudoInput.value.trim()) {
        pseudoInput.value = PseudoGenerator.generatePseudo();
      }
    });
  }

  async function loadQuestions() {
    const res = await fetch('data/questions.json');
    questions = shuffle(await res.json());
    showQuestion();
  }

  function resultIcons(historyIndex, manualResult) {
    const correctClass = manualResult === true ? 'is-active result-correct' : '';
    const wrongClass = manualResult === false ? 'is-active result-wrong' : '';

    return `
      <button type="button" class="result-icon result-toggle ${correctClass}" data-history-index="${historyIndex}" data-result="correct" aria-label="Marquer comme bonne réponse">✓</button>
      <button type="button" class="result-icon result-toggle ${wrongClass}" data-history-index="${historyIndex}" data-result="wrong" aria-label="Marquer comme mauvaise réponse">✗</button>
    `;
  }

  function resultStateClass(manualResult) {
    if (manualResult === true) return 'history-correct';
    if (manualResult === false) return 'history-wrong';
    return 'history-neutral';
  }

  function showQuestion() {
    if (currentIndex >= questions.length) {
      questionText.textContent = 'Bravo ! Toutes les questions sont terminées.';
      answerInput.style.display = 'none';
      validateBtn.style.display = 'none';
      questionNumber.textContent = 'Terminé';
      questionSubject.textContent = '';
      return;
    }

    const q = questions[currentIndex];
    questionNumber.textContent = `Question ${currentIndex + 1} / ${questions.length}`;
    questionSubject.textContent = q.subject;
    questionText.textContent = q.question;
    answerInput.value = '';
    answerInput.disabled = false;
    validateBtn.disabled = false;
    answerInput.focus();
  }

  function validate() {
    if (currentIndex >= questions.length) return;

    const q = questions[currentIndex];
    const userAnswer = answerInput.value.trim();

    history.unshift({
      num: currentIndex + 1,
      question: q.question,
      answer: q.answer,
      userAnswer: userAnswer || '(vide)',
      manualResult: null,
    });
    renderHistory();

    currentIndex++;
    showQuestion();
  }

  function renderHistory() {
    if (history.length === 0) {
      historyList.innerHTML = '<li class="history-empty">Aucune réponse pour l\'instant</li>';
      return;
    }

    historyList.innerHTML = history
      .map(
        (h, index) => `
        <li class="history-item ${resultStateClass(h.manualResult)}">
          <span class="num">#${h.num}</span>${resultIcons(index, h.manualResult)}
          <div class="question-preview" title="${escapeAttr(h.question)}">${escapeHtml(h.question)}</div>
          <div class="answer-text">${escapeHtml(h.userAnswer)}</div>
        </li>`
      )
      .join('');
  }

  function setManualResult(historyIndex, selectedResult) {
    const entry = history[historyIndex];
    if (!entry) return;

    if (selectedResult === 'correct') {
      entry.manualResult = entry.manualResult === true ? null : true;
    } else if (selectedResult === 'wrong') {
      entry.manualResult = entry.manualResult === false ? null : false;
    }

    renderHistory();
  }

  function escapeHtml(str) {
    const div = document.createElement('div');
    div.textContent = str;
    return div.innerHTML;
  }

  function escapeAttr(str) {
    return str.replace(/"/g, '&quot;').replace(/'/g, '&#39;');
  }

  function toggleSidebar() {
    const open = sidebar.classList.toggle('open');
    document.body.classList.toggle('sidebar-open', open);
    sidebarToggle.setAttribute('aria-expanded', String(open));
  }

  validateBtn.addEventListener('click', validate);

  answerInput.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      validate();
    }
  });

  sidebarToggle.addEventListener('click', toggleSidebar);

  historyList.addEventListener('click', (event) => {
    const btn = event.target.closest('.result-toggle');
    if (!btn) return;

    const historyIndex = Number(btn.dataset.historyIndex);
    setManualResult(historyIndex, btn.dataset.result);
  });

  initPseudo();
  renderHistory();
  loadQuestions();
})();
