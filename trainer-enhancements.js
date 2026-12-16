(function () {
  'use strict';

  if (window.__SRX_TRAINER_ENHANCEMENTS_V2__) return;
  window.__SRX_TRAINER_ENHANCEMENTS_V2__ = true;

  var BASKET_KEY = 'srx_basket';
  var CATEGORY_KEY = 'srx_extra_training_category';
  var currentCategory = 'all';
  var observer = null;
  var enhanceTimer = null;
  var seedTimer = null;
  var rootBody = null;
  var enhancing = false;

  var CATEGORIES = [
    { id: 'fighter-hands', name: 'Скорость рук', icon: '🥊' },
    { id: 'fighter-feet', name: 'Скорость ног и футворк', icon: '👣' },
    { id: 'fighter-reaction', name: 'Реакция и уклоны', icon: '🎯' },
    { id: 'fighter-defense', name: 'Защита и контратака', icon: '🛡️' },
    { id: 'fighter-combos', name: 'Комбинации ударов', icon: '👊' },
    { id: 'fighter-explosive', name: 'Взрывная сила бойца', icon: '💥' },
    { id: 'fighter-endurance', name: 'Выносливость раундов', icon: '🔥' },
    { id: 'fighter-bag', name: 'Работа на мешке', icon: '🥊' },
    { id: 'fighter-coordination', name: 'Координация бойца', icon: '🤸' },
    { id: 'fighter-mobility', name: 'Мобильность бойца', icon: '🔄' },
    { id: 'fighter-core', name: 'Корпус и устойчивость', icon: '🧘' },
    { id: 'fighter-conditioning', name: 'Боевая функциональная подготовка', icon: '⚡' }
  ];

  var FIGHTER_EXERCISES = [
    {
      id: 'srx_fighter_shadow_speed',
      name: 'Скоростной бой с тенью',
      group: 'Кардио', met: 8, icon: '🥊',
      mode: 'time', timeSec: 30, reps: 1, sets: 3, prepSec: 5, restSec: 30,
      note: 'Работай быстро и расслабленно. Сохраняй стойку и возвращай руки к защите.'
    },
    {
      id: 'srx_fighter_fast_jabs',
      name: 'Серия быстрых прямых ударов',
      group: 'Кардио', met: 7, icon: '👊',
      mode: 'time', timeSec: 20, reps: 1, sets: 4, prepSec: 5, restSec: 30,
      note: 'Короткие серии прямых ударов по воздуху или лапам. Не теряй равновесие.'
    },
    {
      id: 'srx_fighter_jab_cross',
      name: 'Двойка: джеб — кросс',
      group: 'Кардио', met: 7, icon: '🥊',
      mode: 'reps', timeSec: 30, reps: 20, sets: 3, prepSec: 5, restSec: 30,
      note: 'После каждого кросса возвращай руку к подбородку.'
    },
    {
      id: 'srx_fighter_combo_123',
      name: 'Комбинация: джеб — кросс — хук',
      group: 'Кардио', met: 8, icon: '👊',
      mode: 'reps', timeSec: 30, reps: 12, sets: 3, prepSec: 5, restSec: 40,
      note: 'Сначала выполняй комбинацию технично, затем постепенно увеличивай скорость.'
    },
    {
      id: 'srx_fighter_slip_line',
      name: 'Уклоны по линии',
      group: 'Кардио', met: 6, icon: '🛡️',
      mode: 'time', timeSec: 30, reps: 1, sets: 3, prepSec: 5, restSec: 30,
      note: 'Держи корпус собранным, не наклоняйся слишком низко и возвращайся в стойку.'
    },
    {
      id: 'srx_fighter_slip_counter',
      name: 'Уклон с ответным ударом',
      group: 'Кардио', met: 7, icon: '🎯',
      mode: 'reps', timeSec: 30, reps: 12, sets: 3, prepSec: 5, restSec: 35,
      note: 'После уклона выполни один контролируемый ответный удар.'
    },
    {
      id: 'srx_fighter_pivot',
      name: 'Поворот на опорной ноге',
      group: 'Ноги', met: 5, icon: '👣',
      mode: 'reps', timeSec: 30, reps: 12, sets: 3, prepSec: 5, restSec: 25,
      note: 'Работай в обе стороны. Колени слегка согнуты, стойка остаётся устойчивой.'
    },
    {
      id: 'srx_fighter_in_out',
      name: 'Шаг вперёд и назад в стойке',
      group: 'Кардио', met: 6, icon: '👣',
      mode: 'time', timeSec: 30, reps: 1, sets: 3, prepSec: 5, restSec: 25,
      note: 'Не скрещивай ноги. Сохраняй расстояние между стопами.'
    },
    {
      id: 'srx_fighter_lateral_steps',
      name: 'Боковые шаги в боевой стойке',
      group: 'Кардио', met: 6, icon: '👣',
      mode: 'time', timeSec: 30, reps: 1, sets: 3, prepSec: 5, restSec: 25,
      note: 'Передвигайся в обе стороны, не своди стопы вместе.'
    },
    {
      id: 'srx_fighter_split_step',
      name: 'Пружинящий шаг бойца',
      group: 'Кардио', met: 7, icon: '⚡',
      mode: 'time', timeSec: 20, reps: 1, sets: 4, prepSec: 5, restSec: 30,
      note: 'Делай лёгкие короткие перемещения и не зажимай плечи.'
    },
    {
      id: 'srx_fighter_sprawl',
      name: 'Спраул с возвращением в стойку',
      group: 'Всё тело', met: 9, icon: '💥',
      mode: 'reps', timeSec: 30, reps: 8, sets: 3, prepSec: 5, restSec: 45,
      note: 'Выполняй на нескользкой поверхности. Возвращайся в устойчивую стойку.'
    },
    {
      id: 'srx_fighter_jump_lunge',
      name: 'Выпады со сменой ног',
      group: 'Ноги', met: 8, icon: '🔥',
      mode: 'time', timeSec: 20, reps: 1, sets: 3, prepSec: 5, restSec: 45,
      note: 'При дискомфорте в коленях замени упражнение обычными выпадами.'
    },
    {
      id: 'srx_fighter_mountain_climber',
      name: 'Альпинист в быстром темпе',
      group: 'Кардио', met: 8, icon: '⚡',
      mode: 'time', timeSec: 20, reps: 1, sets: 4, prepSec: 5, restSec: 35,
      note: 'Удерживай корпус ровно и не задерживай дыхание.'
    },
    {
      id: 'srx_fighter_burpee',
      name: 'Бёрпи для боевой выносливости',
      group: 'Всё тело', met: 9, icon: '🔥',
      mode: 'time', timeSec: 30, reps: 1, sets: 3, prepSec: 5, restSec: 45,
      note: 'Начинай в контролируемом темпе. Прыжок можно заменить шагом назад.'
    },
    {
      id: 'srx_fighter_pushup_explosive',
      name: 'Взрывные отжимания',
      group: 'Грудь', met: 8, icon: '💥',
      mode: 'reps', timeSec: 30, reps: 6, sets: 3, prepSec: 5, restSec: 60,
      note: 'Выполняй только при уверенной технике. Облегчённый вариант — отжимания от высокой опоры.'
    },
    {
      id: 'srx_fighter_squat_jump',
      name: 'Прыжковые приседания',
      group: 'Ноги', met: 8, icon: '🦵',
      mode: 'reps', timeSec: 30, reps: 8, sets: 3, prepSec: 5, restSec: 50,
      note: 'Приземляйся мягко. При дискомфорте замени обычными приседаниями.'
    },
    {
      id: 'srx_fighter_plank_shoulder',
      name: 'Планка с касанием плеч',
      group: 'Пресс', met: 5, icon: '🧘',
      mode: 'time', timeSec: 30, reps: 1, sets: 3, prepSec: 5, restSec: 30,
      note: 'Старайся не раскачивать таз. При необходимости выполняй упражнение с колен.'
    },
    {
      id: 'srx_fighter_dead_bug',
      name: 'Мёртвый жук для стабилизации корпуса',
      group: 'Пресс', met: 3.5, icon: '🧘',
      mode: 'reps', timeSec: 30, reps: 10, sets: 3, prepSec: 5, restSec: 25,
      note: 'Двигай противоположными рукой и ногой, поясницу держи спокойно.'
    },
    {
      id: 'srx_fighter_jump_rope',
      name: 'Скакалка: быстрые интервалы',
      group: 'Кардио', met: 10, icon: '🪢',
      mode: 'time', timeSec: 30, reps: 1, sets: 4, prepSec: 5, restSec: 30,
      note: 'Прыгай невысоко и мягко. Без скакалки можно имитировать движения.'
    },
    {
      id: 'srx_fighter_high_knees',
      name: 'Высокие колени в раундовом темпе',
      group: 'Кардио', met: 8, icon: '🏃',
      mode: 'time', timeSec: 30, reps: 1, sets: 3, prepSec: 5, restSec: 35,
      note: 'Держи корпус вертикально и сохраняй контроль движений.'
    },
    {
      id: 'srx_fighter_single_leg_balance',
      name: 'Баланс на одной ноге в стойке',
      group: 'Ноги', met: 3.5, icon: '🎯',
      mode: 'time', timeSec: 20, reps: 1, sets: 3, prepSec: 5, restSec: 20,
      note: 'Выполни на обе стороны. При необходимости держись рядом с устойчивой опорой.'
    },
    {
      id: 'srx_fighter_shadow_defense',
      name: 'Бой с тенью: защита и выход с линии',
      group: 'Кардио', met: 7, icon: '🛡️',
      mode: 'time', timeSec: 45, reps: 1, sets: 3, prepSec: 5, restSec: 40,
      note: 'Чередуй уклон, шаг в сторону и возвращение в стойку.'
    },
    {
      id: 'srx_fighter_round_burst',
      name: 'Раунд: ускорения по таймеру',
      group: 'Кардио', met: 8, icon: '⏱️',
      mode: 'time', timeSec: 60, reps: 1, sets: 3, prepSec: 5, restSec: 45,
      note: 'Чередуй спокойную техничную работу и короткие ускорения.'
    }
  ];

  function readBasket() {
    try {
      var value = JSON.parse(localStorage.getItem(BASKET_KEY) || '[]');
      return Array.isArray(value) ? value : [];
    } catch (error) {
      return [];
    }
  }

  function writeBasket(items) {
    try {
      localStorage.setItem(BASKET_KEY, JSON.stringify(items));
      return true;
    } catch (error) {
      return false;
    }
  }

  function showToast(message) {
    var toast = document.getElementById('srx-enhancement-toast');

    if (!toast) {
      toast = document.createElement('div');
      toast.id = 'srx-enhancement-toast';
      toast.style.cssText =
        'position:fixed;left:50%;bottom:28px;transform:translateX(-50%);' +
        'z-index:10050;max-width:88vw;padding:11px 15px;border-radius:11px;' +
        'background:#182230;border:1px solid #f97316;color:#fff;font-size:13px;' +
        'text-align:center;opacity:0;pointer-events:none;transition:opacity .18s';
      document.body.appendChild(toast);
    }

    toast.textContent = message;
    toast.style.opacity = '1';
    clearTimeout(toast.__hideTimer);
    toast.__hideTimer = setTimeout(function () {
      toast.style.opacity = '0';
    }, 1800);
  }

  function updateBasketButtonLabels() {
    var basket = readBasket();
    var counts = Object.create(null);

    basket.forEach(function (id) {
      var key = String(id);
      counts[key] = (counts[key] || 0) + 1;
    });

    document.querySelectorAll('[data-basket-add]').forEach(function (button) {
      var id = String(button.getAttribute('data-basket-add') || '');
      var count = counts[id] || 0;
      var label = '🧺 ＋ в корзину' + (count ? ' (' + count + ')' : '');

      if (button.textContent !== label) {
        button.textContent = label;
      }
    });
  }

  function refreshCurrentView() {
    if (window.SRX && typeof window.SRX.reload === 'function') {
      window.SRX.reload();
    } else {
      updateBasketButtonLabels();
    }
  }

  function handleBasketClick(event) {
    var target = event.target;
    if (!target || !target.closest) return;

    var button = target.closest('[data-basket-add]');
    if (!button) return;

    event.preventDefault();
    event.stopPropagation();
    if (event.stopImmediatePropagation) event.stopImmediatePropagation();

    var exerciseId = button.getAttribute('data-basket-add');
    if (!exerciseId) {
      showToast('Не удалось определить упражнение');
      return;
    }

    var basket = readBasket();
    basket.push(String(exerciseId));

    if (!writeBasket(basket)) {
      showToast('Не удалось сохранить корзину. Освободи память телефона.');
      return;
    }

    showToast('Добавлено в корзину: ' + basket.length + ' элементов');
    refreshCurrentView();
  }

  function categoryById(id) {
    for (var i = 0; i < CATEGORIES.length; i++) {
      if (CATEGORIES[i].id === id) return CATEGORIES[i];
    }
    return null;
  }

  function findWorkoutLists() {
    var profile = window.currentProfileData;
    if (!profile || !Array.isArray(profile.workoutLists)) return [];
    return profile.workoutLists;
  }

  function findWorkoutsCard() {
    var cards = document.querySelectorAll('#srx-root .srx-card');

    for (var i = 0; i < cards.length; i++) {
      var title = cards[i].querySelector('h3');
      if (title && title.textContent.trim() === 'Мои тренировки') {
        return cards[i];
      }
    }

    return null;
  }

  function applyCategoryFilter() {
    var card = findWorkoutsCard();
    if (!card) return;

    var lists = findWorkoutLists();
    var rows = card.querySelectorAll('.srx-list-item');
    var usedIds = Object.create(null);

    Array.prototype.forEach.call(rows, function (row) {
      var nameElement = row.querySelector('.srx-name');
      if (!nameElement) return;

      var workoutName = nameElement.textContent.trim();
      var match = null;

      for (var i = 0; i < lists.length; i++) {
        var list = lists[i];
        if (usedIds[String(list.id)]) continue;
        if (String(list.name || 'Без названия') !== workoutName) continue;
        match = list;
        break;
      }

      if (match) usedIds[String(match.id)] = true;

      var visible = currentCategory === 'all' ||
        !!match && String(match.category || '') === currentCategory;

      row.style.display = visible ? '' : 'none';
    });
  }

  function updateCategoryButtons() {
    var containers = document.querySelectorAll('#srx-root .srx-card');
    var section = null;

    Array.prototype.forEach.call(containers, function (card) {
      if (card.textContent.indexOf('Разделы тренировок') !== -1) {
        section = card;
      }
    });

    if (!section) return;

    var chips = section.querySelector('.srx-chips');
    if (!chips) return;

    CATEGORIES.forEach(function (category) {
      var selector = '[data-srx-extra-category="' + category.id + '"]';
      if (chips.querySelector(selector)) return;

      var button = document.createElement('button');
      button.type = 'button';
      button.className = 'srx-chip';
      button.setAttribute('data-srx-extra-category', category.id);
      button.textContent = category.icon + ' ' + category.name;
      chips.appendChild(button);
    });

    if (!chips.querySelector('[data-srx-extra-category="all"]')) {
      var allButton = document.createElement('button');
      allButton.type = 'button';
      allButton.className = 'srx-chip';
      allButton.setAttribute('data-srx-extra-category', 'all');
      allButton.textContent = '🏋️ Все направления';
      chips.appendChild(allButton);
    }

    Array.prototype.forEach.call(
      chips.querySelectorAll('[data-srx-extra-category]'),
      function (button) {
        var active = button.getAttribute('data-srx-extra-category') === currentCategory;
        button.classList.toggle('on', active);
      }
    );
  }

  function addCategoryOptions() {
    var select = document.querySelector('#srx-root [data-ref="listCategory"]');
    if (!select) return;

    CATEGORIES.forEach(function (category) {
      var exists = Array.prototype.some.call(select.options, function (option) {
        return option.value === category.id;
      });

      if (exists) return;

      var option = document.createElement('option');
      option.value = category.id;
      option.textContent = category.icon + ' ' + category.name;
      select.appendChild(option);
    });
  }

  function enhanceUI() {
    if (enhancing) return;
    enhancing = true;

    try {
      addCategoryOptions();
      updateCategoryButtons();
      applyCategoryFilter();
      updateBasketButtonLabels();
    } finally {
      enhancing = false;
    }
  }

  function scheduleEnhance() {
    if (enhanceTimer) return;

    enhanceTimer = setTimeout(function () {
      enhanceTimer = null;
      enhanceUI();
    }, 80);
  }

  function seedFighterExercises() {
    var profile = window.currentProfileData;
    if (!profile || typeof profile !== 'object') return false;

    if (!Array.isArray(profile.customExercises)) {
      profile.customExercises = [];
    }

    var existing = Object.create(null);

    profile.customExercises.forEach(function (exercise) {
      if (exercise && exercise.id) existing[String(exercise.id)] = true;
    });

    var added = false;

    FIGHTER_EXERCISES.forEach(function (exercise) {
      if (existing[exercise.id]) return;

      var copy = Object.assign({}, exercise, {
        createdAt: new Date().toISOString(),
        system: true
      });

      profile.customExercises.push(copy);
      existing[exercise.id] = true;
      added = true;
    });

    if (added) {
      try {
        localStorage.setItem('cachedProfile', JSON.stringify(profile));
      } catch (error) {
        console.warn('[SRX] Не удалось сохранить упражнения бойца:', error);
      }

      try {
        window.dispatchEvent(new CustomEvent('srx:profile-changed', {
          detail: { source: 'fighter-exercises' }
        }));
      } catch (error) {}

      refreshCurrentView();
    }

    return true;
  }

  function handleCategoryClick(event) {
    var target = event.target;
    if (!target || !target.closest) return;

    var extraButton = target.closest('[data-srx-extra-category]');

    if (extraButton) {
      event.preventDefault();
      event.stopPropagation();
      if (event.stopImmediatePropagation) event.stopImmediatePropagation();

      currentCategory = extraButton.getAttribute('data-srx-extra-category') || 'all';

      try {
        localStorage.setItem(CATEGORY_KEY, currentCategory);
      } catch (error) {}

      updateCategoryButtons();
      applyCategoryFilter();
      return;
    }

    var standardButton = target.closest('[data-act="trainingCategory"]');
    if (standardButton && currentCategory !== 'all') {
      currentCategory = 'all';

      try {
        localStorage.setItem(CATEGORY_KEY, 'all');
      } catch (error) {}

      scheduleEnhance();
    }
  }

  document.addEventListener('click', handleBasketClick, true);
  document.addEventListener('click', handleCategoryClick, true);

  try {
    currentCategory = localStorage.getItem(CATEGORY_KEY) || 'all';
  } catch (error) {
    currentCategory = 'all';
  }

  function attachObserver() {
    var body = document.querySelector('#srx-root [data-ref="body"]');

    if (!body) return false;
    if (body === rootBody && observer) return true;

    if (observer) observer.disconnect();

    rootBody = body;
    observer = new MutationObserver(scheduleEnhance);
    observer.observe(rootBody, {
      childList: true,
      subtree: true
    });

    scheduleEnhance();
    return true;
  }

  var attachTimer = setInterval(function () {
    if (attachObserver()) {
      clearInterval(attachTimer);
    }
  }, 300);

  setTimeout(function () {
    clearInterval(attachTimer);
  }, 30000);

  seedTimer = setInterval(function () {
    if (seedFighterExercises()) {
      clearInterval(seedTimer);
      seedTimer = null;
      scheduleEnhance();
    }
  }, 500);

  setTimeout(function () {
    if (seedTimer) {
      clearInterval(seedTimer);
      seedTimer = null;
    }
  }, 30000);

  window.addEventListener('load', function () {
    attachObserver();
    scheduleEnhance();
  });

  console.log('[SRX] trainer enhancements v2 loaded');
})();