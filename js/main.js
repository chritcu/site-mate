(function () {
  'use strict';

  // --- Dark Mode ---
  const themeToggle = document.getElementById('theme-toggle');
  const storedTheme = localStorage.getItem('theme');

  if (storedTheme === 'dark') {
    document.documentElement.classList.add('dark');
  }

  if (themeToggle) {
    themeToggle.addEventListener('click', function () {
      const isDark = document.documentElement.classList.toggle('dark');
      localStorage.setItem('theme', isDark ? 'dark' : 'light');
      this.textContent = isDark ? '\u2600\uFE0F' : '\u{1F319}';
    });

    themeToggle.textContent = document.documentElement.classList.contains('dark') ? '\u2600\uFE0F' : '\u{1F319}';
  }

  // --- Hamburger Menu ---
  const hamburger = document.getElementById('hamburger');
  const navLinks = document.getElementById('nav-links');

  if (hamburger && navLinks) {
    hamburger.addEventListener('click', function () {
      var willOpen = !navLinks.classList.contains('open');
      navLinks.classList.toggle('open');

      if (willOpen && window.innerWidth <= 768) {
        navLinks.scrollTop = 0;
        document.querySelectorAll('.nav-links li.dropdown.open').forEach(function (li) {
          li.classList.remove('open');
        });
      }
    });

    document.addEventListener('click', function (e) {
      if (!hamburger.contains(e.target) && !navLinks.contains(e.target)) {
        navLinks.classList.remove('open');
      }
    });
  }

  // --- Dropdown toggle (mobile) ---
  document.querySelectorAll('.nav-links .drop-btn').forEach(function (btn) {
    btn.addEventListener('click', function (e) {
      if (window.innerWidth <= 768) {
        e.preventDefault();
        var li = this.closest('li.dropdown');
        if (li) {
          var wasOpen = li.classList.contains('open');

          document.querySelectorAll('.nav-links li.dropdown.open').forEach(function (openLi) {
            if (openLi !== li) {
              openLi.classList.remove('open');
            }
          });

          li.classList.toggle('open');

          if (!wasOpen && li.classList.contains('open')) {
            navLinks.scrollTop = li.offsetTop;
            var content = li.querySelector('.dropdown-content');
            if (content) {
              content.scrollTop = 0;
            }
          }
        }
      }
    });
  });

  // Close dropdowns on outside click (mobile)
  document.addEventListener('click', function (e) {
    if (window.innerWidth <= 768) {
      document.querySelectorAll('.nav-links li.dropdown.open').forEach(function (li) {
        if (!li.contains(e.target)) {
          li.classList.remove('open');
        }
      });
    }
  });

  // --- Active Nav Link ---
  var currentPath = window.location.pathname;
  document.querySelectorAll('.nav-links a').forEach(function (link) {
    var href = link.getAttribute('href');
    if (href && currentPath.endsWith(href)) {
      link.classList.add('active');
      var li = link.closest('li.dropdown');
      if (li) {
        li.classList.add('active');
      }
    }
  });

  // --- Progress Tracking (LocalStorage) ---
  const PROGRESS_KEY = 'mathEduProgress';
  var ALL_LESSON_IDS = [
    'algebra-ecuatii', 'algebra-sisteme', 'algebra-functii', 'algebra-modul',
    'algebra-functia-gradul-1',
    'algebra-functia-gradul-2',
    'algebra-proprietati-functii',
    'algebra-inductie',
    'algebra-progresii-aritmetice', 'algebra-progresii-geometrice',
    'algebra-inegalitati', 'algebra-parte-intreaga',
    'geometrie-triunghi', 'geometrie-cerc', 'geometrie-cercul-trigonometric', 'geometrie-functii-trigonometrice', 'geometrie-reducerea-primul-cadran', 'geometrie-formule-sume-diferente-unghiuri', 'geometrie-aplicatii-trigonometrie', 'geometrie-vectori',
    'algebra-radicali', 'algebra-puteri', 'algebra-logaritmi', 'algebra-functia-exponentiala', 'algebra-functia-logaritmica', 'algebra-functia-radical', 'algebra-functia-putere', 'algebra-ecuatii-exponentiale', 'algebra-ecuatii-logaritmice', 'algebra-ecuatii-irationale', 'algebra-matematici-financiare', 'numere-complexe', 'numere-complexe-trigonometrica', 'aplicatii-nr-complexe-geometrie', 'geometrie-analitica',
    'geometrie-spatiu', 'trigonometrie-functii', 'trigonometrie-formule', 'trigonometrie-ecuatii', 'trigonometrie-functii-inverse',
    'probabilitati-clasice', 'probabilitati-combinatorica', 'probabilitati-statistica',
    'algebra-matrice', 'algebra-operatii-cu-matrice', 'algebra-puterile-unei-matrice', 'algebra-determinanti-ordin-2-3', 'algebra-definitia-determinantului-ordin-n', 'algebra-proprietati-determinanti', 'algebra-inversa-unei-matrice', 'algebra-ecuatii-matriceale', 'algebra-rangul-unei-matrice', 'algebra-sisteme-liniare', 'algebra-metoda-gauss', 'analiza-limite', 'analiza-derivate', 'analiza-limita-punct-acumulare', 'analiza-calculul-limitelor', 'analiza-limite-fundamentale', 'analiza-asimptote', 'analiza-aplicatii-practice-limite', 'analiza-functii-continue', 'analiza-proprietati-functii-continue', 'analiza-derivata-intr-un-punct', 'analiza-aplicatii-derivate', 'analiza-aplicatii-practice-derivate', 'analiza-proprietati-functii-derivabile', 'analiza-rolul-derivatelor', 'analiza-etapele-reprezentarii-grafice',
    'algebra-legi-de-compozitie', 'algebra-parte-stabila', 'algebra-grupuri', 'algebra-morfisme-de-grupuri', 'algebra-inele', 'algebra-morfisme-de-inele', 'algebra-operatii-cu-polinoame', 'algebra-divizibilitatea-polinoamelor', 'algebra-cmmdc-cmmmc-polinoame', 'algebra-radacinile-polinoamelor', 'algebra-descompunerea-polinoamelor', 'algebra-relatiile-lui-viete', 'algebra-polinoame-coeficienti-nr', 'analiza-integrale', 'analiza-primitive', 'analiza-monotonia-convexitatea-primitive', 'analiza-integrala-nedefinita', 'analiza-integrarea-functiilor-rationale', 'analiza-integrala-definita-leibniz-newton', 'analiza-proprietati-integrala-definita', 'analiza-integrare-prin-parti', 'analiza-schimbarea-de-variabila', 'analiza-aria-subgraficului', 'analiza-volumul-corpului-de-rotatie', 'analiza-alte-aplicatii-integrala-definita', 'analiza-aplicatii-practice-integrala-definita'
  ];

  function migrateProgress(data) {
    var changed = false;
    Object.keys(data).forEach(function (k) {
      if (data[k] && data[k].completed === true && !data[k].status) {
        data[k].status = 'completat';
        delete data[k].completed;
        changed = true;
      }
    });
    return changed;
  }

  function getProgress() {
    try {
      var data = JSON.parse(localStorage.getItem(PROGRESS_KEY)) || {};
      if (migrateProgress(data)) {
        saveProgress(data);
      }
      return data;
    } catch {
      return {};
    }
  }

  function saveProgress(data) {
    localStorage.setItem(PROGRESS_KEY, JSON.stringify(data));
  }

  function getLessonStatus(lessonId) {
    var data = getProgress();
    if (data[lessonId] && data[lessonId].status) {
      return data[lessonId].status;
    }
    return 'neinceput';
  }

  function setLessonStatus(lessonId, status) {
    var data = getProgress();
    data[lessonId] = { status: status, date: new Date().toISOString() };
    saveProgress(data);
  }

  function markLessonInProgress(lessonId) {
    setLessonStatus(lessonId, 'in_progres');
  }

  function markLessonComplete(lessonId) {
    setLessonStatus(lessonId, 'completat');
  }

  function isLessonComplete(lessonId) {
    return getLessonStatus(lessonId) === 'completat';
  }

  function isLessonInProgress(lessonId) {
    return getLessonStatus(lessonId) === 'in_progres';
  }

  function getCompletedCount() {
    var data = getProgress();
    return Object.keys(data).filter(function (k) { return data[k].status === 'completat'; }).length;
  }

  function getInProgressCount() {
    var data = getProgress();
    return Object.keys(data).filter(function (k) { return data[k].status === 'in_progres'; }).length;
  }

  function setAllInProgress() {
    var data = getProgress();
    ALL_LESSON_IDS.forEach(function (id) {
      if (!data[id] || data[id].status === 'neinceput') {
        data[id] = { status: 'in_progres', date: new Date().toISOString() };
      }
    });
    saveProgress(data);
  }

  // Expose globally for inline use
  window.mathEdu = {
    markLessonComplete: markLessonComplete,
    markLessonInProgress: markLessonInProgress,
    isLessonComplete: isLessonComplete,
    isLessonInProgress: isLessonInProgress,
    getLessonStatus: getLessonStatus,
    getCompletedCount: getCompletedCount,
    getInProgressCount: getInProgressCount,
    getProgress: getProgress,
    setAllInProgress: setAllInProgress,
    ALL_LESSON_IDS: ALL_LESSON_IDS,
  };

  // --- Auto-mark lesson progress (for lesson pages) ---
  const lessonMarker = document.getElementById('lesson-marker');
  if (lessonMarker) {
    const lessonId = lessonMarker.getAttribute('data-lesson-id');
    if (lessonId) {
      var currentStatus = getLessonStatus(lessonId);
      const markBtn = document.getElementById('mark-complete');
      if (markBtn) {
        function updateBtnForStatus(status) {
          if (status === 'completat') {
            markBtn.textContent = 'Complet\u0103';
            markBtn.disabled = true;
            markBtn.classList.remove('btn-primary');
            markBtn.classList.add('btn-outline');
          } else if (status === 'in_progres') {
            markBtn.textContent = 'Marcheaz\u0103 ca parcurs';
            markBtn.disabled = false;
            markBtn.classList.remove('btn-outline');
            markBtn.classList.add('btn-primary');
          } else {
            markBtn.textContent = 'Marcheaz\u0103 ca parcurs';
            markBtn.disabled = false;
            markBtn.classList.remove('btn-outline');
            markBtn.classList.add('btn-primary');
          }
        }

        updateBtnForStatus(currentStatus);

        markBtn.addEventListener('click', function () {
          if (getLessonStatus(lessonId) === 'in_progres') {
            markLessonComplete(lessonId);
            updateBtnForStatus('completat');
          } else {
            markLessonInProgress(lessonId);
            updateBtnForStatus('in_progres');
            this.textContent = 'În progres...';
          }
        });
      }
    }
  }

  // --- Quiz auto-check ---
  document.querySelectorAll('.quiz-question').forEach(function (q) {
    const checkBtn = q.querySelector('.check-quiz');
    const radios = q.querySelectorAll('input[type="radio"]');
    const feedback = q.querySelector('.feedback');
    const correctVal = q.getAttribute('data-answer');

    if (checkBtn && correctVal) {
      checkBtn.addEventListener('click', function () {
        let selected = null;
        radios.forEach(function (r) {
          if (r.checked) selected = r.value;
        });
        if (!selected) {
          feedback.textContent = 'Selecteaz\u0103 un r\u0103spuns.';
          feedback.className = 'feedback';
          return;
        }
        if (selected === correctVal) {
          feedback.textContent = 'Corect!';
          feedback.className = 'feedback correct';
        } else {
          feedback.textContent = 'Incorect. Mai \u00eencearc\u0103!';
          feedback.className = 'feedback incorrect';
        }
      });
    }
  });

  // --- Quiz score calculation ---
  document.querySelectorAll('.quiz-score-btn').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var container = btn.closest('.quiz-container') || document;
      var questions = container.querySelectorAll('.quiz-question');
      var total = questions.length;
      var correct = 0;
      questions.forEach(function (q) {
        var selected = q.querySelector('input[type="radio"]:checked');
        var fb = q.querySelector('.feedback');
        if (selected && selected.value === q.getAttribute('data-answer')) {
          correct++;
          if (fb) { fb.textContent = 'Corect!'; fb.className = 'feedback correct'; }
        } else if (fb) {
          fb.textContent = selected ? 'Incorect.' : 'Selecteaz\u0103 un r\u0103spuns.';
          fb.className = 'feedback incorrect';
        }
      });
      var display = container.querySelector('.score-display');
      if (display) {
        var pct = Math.round(correct / total * 100);
        display.textContent = 'Scor: ' + correct + ' / ' + total + ' (' + pct + '%)';
        display.style.display = 'block';
        display.style.color = pct >= 50 ? 'var(--primary)' : '#dc2626';
      }
    });
  });

  // --- Exercise check ---
  document.querySelectorAll('.exercise').forEach(function (ex) {
    const checkBtn = ex.querySelector('.check-exercise');
    const input = ex.querySelector('input[type="text"], input[type="number"]');
    const feedback = ex.querySelector('.feedback');
    const answer = ex.getAttribute('data-answer');

    if (checkBtn && input && answer) {
      checkBtn.addEventListener('click', function () {
        const val = input.value.trim();
        if (!val) {
          feedback.textContent = 'Introdu un r\u0103spuns.';
          feedback.className = 'feedback';
          return;
        }
        if (val.toLowerCase() === answer.toLowerCase()) {
          feedback.textContent = 'Corect!';
          feedback.className = 'feedback correct';
        } else {
          feedback.textContent = 'Incorect. Mai \u00eencearc\u0103!';
          feedback.className = 'feedback incorrect';
        }
      });
    }
  });
})();
