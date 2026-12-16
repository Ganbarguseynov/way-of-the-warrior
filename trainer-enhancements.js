(function () {
  'use strict';

  if (window.__SRX_TRAINER_ENHANCEMENTS__) return;
  window.__SRX_TRAINER_ENHANCEMENTS__ = true;

  var BASKET_KEY = 'srx_basket';
  var EXTRA_FILTER_KEY = 'srx_extra_training_category';
  var currentExtraFilter = 'all';
  var enhanceTimer = null;
  var seedTimer = null;

  var EXTRA_CATEGORIES = [
    { id: 'fighter-hands', name: 'Скорость рук', icon: '🥊' },
    { id: 'fighter-feet', name: 'Скорость ног и футворк', icon: '👣' },
    { id: 'fighter-reaction', name: 'Реакция и уклоны', icon: '🎯' },
    { id: 'fighter-defense', name: 'Защита и контратака', icon: '🛡️' },
    { id: 'fighter-combos', name: 'Комбинации ударов', icon: '👊' },
    { id: 'fighter-explosive', name: 'Взрывная сила бойца', icon: '💥' },
    { id: 'fighter-endurance', name: 'Выносливость раундов', icon: '🔥' },
    { id: 'fighter-bag', name: 'Работа на мешке', icon: '🥊' },
    { id: 'fighter-coordination', name: 'Координация бойца', icon: '🤸' },
    { id: 'fighter-mobility', name: 'Мобильность и разминка бойца', icon: '🔄' },
    { id: 'fighter-core', name: 'Корпус и устойчивость', icon: '🧘' },
    { id: 'fighter-conditioning', name: 'Боевая функциональная подготовка', icon: '⚡' }
  ];

  var FIGHTER_EXERCISES = [
    {
      id: 'srx_fighter_shadow_speed',
      name: 'Скоростной бой с тенью',
      group: 'Кардио',
      met: 8,
      icon: '🥊',
      mode: 'time',
      timeSec: 30,
      reps: 1,
      sets: 3,
      prepSec: 5,
      restSec: 30,
      note: 'Работай быстро и расслабленно. Сохраняй стойку и возвращай руки к защите.'
    },
    {
      id: 'srx_fighter_fast_jabs',
      name: 'Серия быстрых прямых ударов',
      group: 'Кардио',
      met: 7,
      icon: '👊',
      mode: 'time',
      timeSec: 20,
      reps: 1,
      sets: 4,
      prepSec: 5,
      restSec: 30,
      note: 'Короткие серии прямых ударов по воздуху или лапам. Не теряй равновесие.'
    },
    {
      id: 'srx_fighter_jab_cross',
      name: 'Двойка: джеб — кросс',
      group: 'Кардио',
      met: 7,
      icon: '🥊',
      mode: 'reps',
      timeSec: 30,
      reps: 20,
      sets: 3,
      prepSec: 5,
      restSec: 30,
      note: 'После каждого кросса возвращай руку к подбородку.'
    },
    {
      id: 'srx_fighter_combo_123',
      name: 'Комбинация: джеб — кросс — хук',
      group: 'Кардио',
      met: 8,
      icon: '👊',
      mode: 'reps',
      timeSec: 30,
      reps: 12,
      sets: 3,
      prepSec: 5,
      restSec: 40,
      note: 'Сначала выполняй технично, затем постепенно увеличивай скорость.'
    },
    {
      id: 'srx_fighter_slip_line',
      name: 'Уклоны по линии',
      group: 'Кардио',
      met: 6,
      icon: '🛡️',
      mode: 'time',
      timeSec: 30,
      reps: 1,
      sets: 3,
      prepSec: 5,
      restSec: 30,
      note: 'Держи корпус собранным, не наклоняйся слишком низко и возвращайся в стойку.'
    },
    {
      id: 'srx_fighter_slip_counter',
      name: 'Уклон с ответным ударом',
      group: 'Кардио',
      met: 7,
      icon: '🎯',
      mode: 'reps',
      timeSec: 30,
      reps: 12,
      sets: 3,
      prepSec: 5,
      restSec: 35,
      note: 'После уклона сразу выполни один контролируемый ответный удар.'
    },
    {
      id: 'srx_fighter_pivot',
      name: 'Поворот на опорной ноге',
      group: 'Ноги',
      met: 5,
      icon: '👣',
      mode: 'reps',
      timeSec: 30,
      reps: 12,
      sets: 3,
      prepSec: 5,
      restSec: 25,
      note: 'Работай в обе стороны. Колени слегка согнуты, стойка остаётся устойчивой.'
    },
    {
      id: 'srx_fighter_in_out',
      name: 'Шаг вперёд и назад в стойке',
      group: 'Кардио',
      met: 6,
      icon: '👣',
      mode: 'time',
      timeSec: 30,
      reps: 1,
      sets: 3,
      prepSec: 5,
      restSec: 25,
      note: 'Не скрещивай ноги. Сохраняй расстояние между стопами.'
    },
    {
      id: 'srx_fighter_lateral_steps',
      name: 'Боковые шаги в боевой стойке',
      group: 'Кардио',
      met: 6,
      icon: '👣',
      mode: 'time',
      timeSec: 30,
      reps: 1,
      sets: 3,
      prepSec: 5,
      restSec: 25,
      note: 'Передвигайся в обе стороны, не своди стопы вместе.'
    },
    {
      id: 'srx_fighter_split_step',
      name: 'Пружинящий шаг бойца',
      group: 'Кардио',
      met: 7,
      icon: '⚡',
      mode: 'time',
      timeSec: 20,
      reps: 1,
      sets: 4,
      prepSec: 5,
      restSec: 30,
      note: 'Лёгкие короткие перемещения. Не зажимай плечи.'
    },
    {
      id: 'srx_fighter_sprawl',
      name: 'Спраул с возвращением в стойку',
      group: 'Всё тело',
      met: 9,
      icon: '💥',
      mode: 'reps',
      timeSec: 30,
      reps: 8,
      sets: 3,
      prepSec: 5,
      restSec: 45,
      note: 'Выполняй на нескользкой поверхности. Возвращайся в устойчивую стойку.'
    },
    {
      id: 'srx_fighter_jump_lunge',
      name: 'Выпады с быстрой сменой ног',
      group: 'Ноги',
      met: 8,
      icon: '🔥',
      mode: 'time',
      timeSec: 20,
      reps: 1,
      sets: 3,
      prepSec: 5,
      restSec: 45,
      note: 'Выбирай комфортную амплитуду. При дискомфорте замени на обычные выпады.'
    },
    {
      id: 'srx_fighter_mountain_climber',
      name: 'Альпинист в быстром темпе',
      group: 'Кардио',
      met: 8,
      icon: '⚡',
      mode: 'time',
      timeSec: 20,
      reps: 1,
      sets: 4,
      prepSec: 5,
      restSec: 35,
      note: 'Удерживай корпус ровно и не задерживай дыхание.'
    },
    {
      id: 'srx_fighter_burpee',
      name: 'Бёрпи для боевой выносливости',
      group: 'Всё тело',
      met: 9,
      icon: '🔥',
      mode: 'time',
      timeSec: 30,
      reps: 1,
      sets: 3,
      prepSec: 5,
      restSec: 45,
      note: 'Начинай в контролируемом темпе. Прыжок можно заменить шагом назад.'
    },
    {
      id: 'srx_fighter_pushup_explosive',
      name: 'Взрывные отжимания',
      group: 'Грудь',
      met: 8,
      icon: '💥',
      mode: 'reps',
      timeSec: 30,
      reps: 6,
      sets: 3,
      prepSec: 5,
      restSec: 60,
      note: 'Выполняй только при уверенной технике отжиманий. Более лёгкий вариант — отжимания от высокой опоры.'
    },
    {
      id: 'srx_fighter_squat_jump',
      name: 'Прыжковые приседания',
      group: 'Ноги',
      met: 8,
      icon: '🦵',
      mode: 'reps',
      timeSec: 30,
      reps: 8,
      sets: 3,
      prepSec: 5,
      restSec: 50,
      note: 'Приземляйся мягко. При дискомфорте в коленях замени обычными приседаниями.'
    },
    {
      id: 'srx_fighter_plank_shoulder',
      name: 'Планка с касанием плеч',
      group: 'Пресс',
      met: 5,
      icon: '🧘',
      mode: 'time',
      timeSec: 30,
      reps: 1,
      sets: 3,
      prepSec: 5,
      restSec: 30,
      note: 'Старайся не раскачивать таз. Можно выполнять с колен.'
    },
    {
      id: 'srx_fighter_dead_bug',
      name: 'Мёртвый жук для стабилизации корпуса',
      group: 'Пресс',
      met: 3.5,
      icon: '🧘',
      mode: 'reps',
      timeSec: 30,
      reps: 10,
      sets: 3,
      prepSec: 5,
      restSec: 25,
      note: 'Двигай противоположными рукой и ногой, поясницу держи спокойно.'
    },
    {
      id: 'srx_fighter_jump_rope',
      name: 'Скакалка: быстрые интервалы',
      group: 'Кардио',
      met: 10,
      icon: '🪢',
      mode: 'time',
      timeSec: 30,
      reps: 1,
      sets: 4,
      prepSec: 5,
      restSec: 30,
      note: 'Прыгай невысоко и мягко. Если нет скакалки — имитируй движения без неё.'
    },
    {
      id: 'srx_fighter_high_knees',
      name: 'Высокие колени в раундовом темпе',
      group: 'Кардио',
      met: 8,
      icon: '🏃',
      mode: 'time',
      timeSec: 30,
      reps: 1,
      sets: 3,
      prepSec: 5,
      restSec: 35,
      note: 'Держи корпус вертикально и выбирай темп, в котором сохраняется техника.'
    },
    {
      id: 'srx_fighter_single_leg_balance',
      name: 'Баланс на одной ноге в стойке',
      group: 'Ноги',
      met: 3.5,
      icon: '🎯',
      mode: 'time',
      timeSec: 20,
      reps: 1,
      sets: 3,
      prepSec: 5,
      restSec: 20,
      note: 'Выполни на обе стороны. При необходимости держись рядом с устойчивой опорой.'
    },
    {
      id: 'srx_fighter_shadow_defense',
      name: 'Бой с тенью: защита и выход с линии',
      group: 'Кардио',
      met: 7,
      icon: '🛡️',
      mode: 'time',
      timeSec: 45,
      reps: 1,
      sets: 3,
      prepSec: 5,
      restSec: 40,
      note: 'Чередуй уклон, шаг в сторону и возвращение в стойку. Не выполняй резкие движения через боль.'
    },
    {
      id: 'srx_fighter_round_burst',
      name: 'Раунд: ускорения по сигналу таймера',
      group: 'Кардио',
      met: 8,
      icon: '⏱️',
      mode: 'time',
      timeSec: 60,
      reps: 1,
      sets: 3,
      prepSec: 5,
      restSec: 45,
      note: 'Чередуй спокойную техничную работу и короткие ускорения.'
    }
  ];

  function readBasket() {
    try {
      var basket = JSON.parse(localStorage.getItem(BASKET_KEY) || '[]');
      return Array.isArray(basket) ? basket : [];
    } catch (e) {
      return [];
    }
  }

  function saveBasket(basket) {
    try {
      localStorage.setItem(BASKET_KEY, JSON.stringify(basket));
      return true;
    } catch (e) {
      return false;
    }
  }

  function toast(message) {
    var el = document.getElementById('srx-enhancement-toast');
    if (!el) {
      el = document.createElement('div');
      el.id = 'srx-enhancement-toast';
      el.style.cssText =
        'position:fixed;left:50%;bottom:28px;transform:translateX(-50%);' +
        'z-index:10050;max-width:88vw;padding:11px 15px;border-radius:11px;' +
        'background:#182230;border:1px solid #f97316;color:#fff;font-size:13px;' +
        'text-align:center;opacity:0;pointer-events:none;transition:opacity .18s';
      document.body.appendChild(el);
    }
    el.textContent = message;
    el.style.opacity = '1';
    clearTimeout(el.__hideTimer);
    el.__hideTimer = setTimeout(function () {
      el.style.opacity = '0';
    }, 1800);
  }

  function showBasketButtonCount() {
    var basket = readBasket();
    var counts = {};
    basket.forEach(function (id) {
      counts[String(id)] = (counts[String(id)] || 0) + 1;
    });

    document.querySelectorAll('[data-basket-add]').forEach(function (button) {
      var id = String(button.getAttribute('data-basket-add') || '');
      var count = counts[id] || 0;
      button.textContent = '🧺 ＋ в корзину' + (count ? ' (' + count + ')' : '');
    });
  }

  function handleBasketClick(event) {
    var target = event.target;
    if (!target || !target.closest) return;

    var button = target.closest('[data-basket-add]');
    if (!button) return;

    event.preventDefault();
    event.stopPropagation();
    if (event.stopImmediatePropagation) event.stopImmediatePropagation();

    var id = button.getAttribute('data-basket-add');
    if (!id) {
      toast('Не удалось определить упражнение');
      return;
    }

    var basket = readBasket();
    basket.push(String(id));

    if (!saveBasket(basket)) {
      toast('Не удалось сохранить корзину. Освободи память телефона.');
      return;
    }

    toast('Добавлено в корзину: ' + basket.length + ' элементов');

    if (window.SRX && typeof window.SRX.reload === 'function') {
      window.SRX.reload();
    } else {
      showBasketButtonCount();
    }
  }

  function categoryLabel(id) {
    for (var i = 0; i < EXTRA_CATEGORIES.length; i++) {
      if (EXTRA_CATEGORIES[i].id === id) return EXTRA_CATEGORIES[i].name;
    }
    return '';
  }

  function getProfileLists() {
    var profile = window.currentProfileData;
    if (!profile || !Array.isArray(profile.workoutLists)) return [];
    return profile.workoutLists;
  }

  function applyExtraCategoryFilter() {
    var cards = Array.prototype.slice.call(document.querySelectorAll('.srx-card'));
    var workoutsCard = null;

    cards.forEach(function (card) {
      var title = card.querySelector('h3');
      if (title && title.textContent.trim() === 'Мои тренировки') {
        workoutsCard = card;
      }
    });

    if (!workoutsCard) return;

    var lists = getProfileLists();
    var rows = workoutsCard.querySelectorAll('.srx-list-item');
    var filter = currentExtraFilter;

    Array.prototype.forEach.call(rows, function (row) {
      var nameEl = row.querySelector('.srx-name');
      if (!nameEl) return;

      var workoutName = nameEl.textContent.trim();
      var matchingLists = lists.filter(function (list) {
        return String(list.name || 'Без названия') === workoutName;
      });

      var matches = filter === 'all' || matchingLists.some(function (list) {
        return String(list.category || '') === filter;
      });

      row.style.display = matches ? '' : 'none';
    });
  }

  function addCategoryOptions() {
    var select = document.querySelector('[data-ref="listCategory"]');
    if (!select) return;

    EXTRA_CATEGORIES.forEach(function (category) {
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

  function addCategoryChips() {
    var containers = document.querySelectorAll('.srx-card');
    var section = null;

    Array.prototype.forEach.call(containers, function (card) {
      if (card.textContent.indexOf('Разделы тренировок') !== -1) section = card;
    });

    if (!section) return;

    var chips = section.querySelector('.srx-chips');
    if (!chips) return;

    EXTRA_CATEGORIES.forEach(function (category) {
      var exists = chips.querySelector('[data-srx-extra-category="' + category.id + '"]');
      if (exists) return;

      var button = document.createElement('button');
      button.type = 'button';
      button.className = 'srx-chip';
      button.setAttribute('data-srx-extra-category', category.id);
      button.textContent = category.icon + ' ' + category.name;
      chips.appendChild(button);
    });

    var allButton = chips.querySelector('[data-srx-extra-category="all"]');
    if (!allButton) {
      allButton = document.createElement('button');
      allButton.type = 'button';
      allButton.className = 'srx-chip';
      allButton.setAttribute('data-srx-extra-category', 'all');
      allButton.textContent = '🏋️ Все направления';
      chips.appendChild(allButton);
    }

    Array.prototype.forEach.call(chips.querySelectorAll('[data-srx-extra-category]'), function (button) {
      button.classList.toggle(
        'on',
        button.getAttribute('data-srx-extra-category') === currentExtraFilter
      );
    });
  }

  function enhanceTrainerUI() {
    addCategoryOptions();
    addCategoryChips();
    applyExtraCategoryFilter();
    showBasketButtonCount();
  }

  function scheduleEnhance() {
    clearTimeout(enhanceTimer);
    enhanceTimer = setTimeout(enhanceTrainerUI, 40);
  }

  function seedFighterExercises() {
    var profile = window.currentProfileData;
    if (!profile || typeof profile !== 'object') return false;

    if (!Array.isArray(profile.customExercises)) profile.customExercises = [];

    var existing = {};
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
      } catch (e) {
        console.warn('[SRX] Не удалось сохранить дополнительные упражнения локально:', e);
      }

      try {
        window.dispatchEvent(new CustomEvent('srx:profile-changed', {
          detail: { source: 'fighter-exercises' }
        }));
      } catch (e) {}

      if (window.SRX && typeof window.SRX.reload === 'function') {
        window.SRX.reload();
      }
    }

    return true;
  }

  function handleExtraCategoryClick(event) {
    var target = event.target;
    if (!target || !target.closest) return;

    var button = target.closest('[data-srx-extra-category]');
    if (!button) return;

    event.preventDefault();
    event.stopPropagation();
    if (event.stopImmediatePropagation) event.stopImmediatePropagation();

    currentExtraFilter = button.getAttribute('data-srx-extra-category') || 'all';
    try {
      localStorage.setItem(EXTRA_FILTER_KEY, currentExtraFilter);
    } catch (e) {}

    addCategoryChips();
    applyExtraCategoryFilter();
  }

  document.addEventListener('click', handleBasketClick, true);
  document.addEventListener('click', handleExtraCategoryClick, true);

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', function () {
      try {
        currentExtraFilter = localStorage.getItem(EXTRA_FILTER_KEY) || 'all';
      } catch (e) {
        currentExtraFilter = 'all';
      }
      scheduleEnhance();
    });
  } else {
    try {
      currentExtraFilter = localStorage.getItem(EXTRA_FILTER_KEY) || 'all';
    } catch (e) {
      currentExtraFilter = 'all';
    }
    scheduleEnhance();
  }

  var observer = new MutationObserver(scheduleEnhance);
  observer.observe(document.documentElement, {
    childList: true,
    subtree: true
  });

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

  console.log('[SRX] trainer enhancements loaded');
})();