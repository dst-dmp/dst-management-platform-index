/*!
 * 一方导航 · 交互
 * 所有入口、文案与搜索引擎都来自 config.js，这个文件只负责渲染与交互。
 */
(function () {
  'use strict';

  var root = document.documentElement;
  var config = window.NAV_CONFIG || {};
  var icons = window.NAV_ICONS || {};

  var THEME_KEY = 'yifang-theme';
  var ENGINE_KEY = 'yifang-engine';
  var THEME_MODES = ['system', 'light', 'dark'];
  var TONES = ['ink', 'blue', 'rose', 'teal', 'orange', 'violet', 'gold', 'green'];
  var systemDark = window.matchMedia
    ? window.matchMedia('(prefers-color-scheme: dark)')
    : { matches: false, addEventListener: null, addListener: null };
  var motionQuery = window.matchMedia
    ? window.matchMedia('(prefers-reduced-motion: reduce)')
    : { matches: false };

  /* ── Utilities ─────────────────────────────────────────── */

  function $(selector, scope) {
    return (scope || document).querySelector(selector);
  }

  function $all(selector, scope) {
    return Array.prototype.slice.call((scope || document).querySelectorAll(selector));
  }

  function text(value, fallback) {
    return typeof value === 'string' && value.trim() ? value.trim() : fallback || '';
  }

  function format(template, values) {
    return String(template).replace(/\{(\w+)\}/g, function (match, key) {
      return Object.prototype.hasOwnProperty.call(values, key) ? String(values[key]) : match;
    });
  }

  function setText(selector, value) {
    var element = $(selector);
    if (element) element.textContent = value;
    return element;
  }

  function storageGet(key) {
    try {
      return window.localStorage.getItem(key);
    } catch (error) {
      return null;
    }
  }

  function storageSet(key, value) {
    try {
      window.localStorage.setItem(key, value);
    } catch (error) {
      /* 隐私模式或禁用存储时，本次会话内的切换仍然有效。 */
    }
  }

  function warn(message) {
    if (window.console && typeof window.console.warn === 'function') {
      window.console.warn('[一方导航] ' + message);
    }
  }

  function iconMarkup(name) {
    var key = Object.prototype.hasOwnProperty.call(icons, name) ? name : 'link';
    var definition = icons[key];
    if (!definition || !definition.body) return '';
    var presentation = definition.fill
      ? 'fill="currentColor"'
      : 'fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"';
    return (
      '<svg class="icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false" ' +
      presentation +
      '>' +
      definition.body +
      '</svg>'
    );
  }

  function hydrateIcons(scope) {
    $all('[data-icon]', scope).forEach(function (element) {
      var requested = element.getAttribute('data-icon');
      if (!Object.prototype.hasOwnProperty.call(icons, requested)) {
        element.setAttribute('data-icon', 'link');
        requested = 'link';
      }
      element.innerHTML = iconMarkup(requested);
    });
  }

  /* ── 主题：跟随系统 / 明亮 / 黑暗 ───────────────────────── */

  var themeSwitch = $('#theme-switch');
  var themeOptions = themeSwitch ? $all('[data-theme-mode]', themeSwitch) : [];
  var themeColorMeta = $('#theme-color');
  var themeTimer = null;
  var currentMode = 'system';

  function normalizeMode(value) {
    return THEME_MODES.indexOf(value) > -1 ? value : '';
  }

  function resolveTheme(mode) {
    if (mode === 'system') return systemDark.matches ? 'dark' : 'light';
    return mode;
  }

  function reflectTheme(mode) {
    var resolved = resolveTheme(mode);
    root.dataset.theme = resolved;
    root.dataset.themeMode = mode;
    root.style.colorScheme = resolved;
    if (themeSwitch) themeSwitch.dataset.mode = mode;
    themeOptions.forEach(function (option) {
      var active = option.dataset.themeMode === mode;
      option.setAttribute('aria-checked', active ? 'true' : 'false');
      option.tabIndex = active ? 0 : -1;
    });
    if (themeColorMeta) {
      themeColorMeta.setAttribute('content', resolved === 'dark' ? '#0c0f11' : '#f3f0e9');
    }
  }

  function applyTheme(mode, animate) {
    if (!normalizeMode(mode)) return;
    if (animate && !motionQuery.matches) {
      root.classList.add('theme-transition');
      window.clearTimeout(themeTimer);
      themeTimer = window.setTimeout(function () {
        root.classList.remove('theme-transition');
      }, 390);
    }
    currentMode = mode;
    reflectTheme(mode);
  }

  function chooseTheme(mode) {
    if (!normalizeMode(mode)) return;
    storageSet(THEME_KEY, mode);
    applyTheme(mode, true);
  }

  function initTheme() {
    var appearance = config.appearance || {};
    var defaultMode = normalizeMode(appearance.defaultMode) || 'system';
    var savedMode = normalizeMode(storageGet(THEME_KEY));
    applyTheme(savedMode || defaultMode, false);

    themeOptions.forEach(function (option, index) {
      option.addEventListener('click', function () {
        chooseTheme(option.dataset.themeMode);
      });

      option.addEventListener('keydown', function (event) {
        var nextIndex = null;
        if (event.key === 'ArrowRight' || event.key === 'ArrowDown') {
          nextIndex = (index + 1) % themeOptions.length;
        } else if (event.key === 'ArrowLeft' || event.key === 'ArrowUp') {
          nextIndex = (index - 1 + themeOptions.length) % themeOptions.length;
        } else if (event.key === 'Home') {
          nextIndex = 0;
        } else if (event.key === 'End') {
          nextIndex = themeOptions.length - 1;
        }
        if (nextIndex === null) return;
        event.preventDefault();
        var nextOption = themeOptions[nextIndex];
        chooseTheme(nextOption.dataset.themeMode);
        nextOption.focus();
      });
    });
  }

  function handleSystemThemeChange() {
    if (currentMode === 'system') applyTheme('system', true);
  }

  if (typeof systemDark.addEventListener === 'function') {
    systemDark.addEventListener('change', handleSystemThemeChange);
  } else if (typeof systemDark.addListener === 'function') {
    systemDark.addListener(handleSystemThemeChange);
  }

  /* ── 日期 ───────────────────────────────────────────────── */

  var WEEKDAYS = ['周日', '周一', '周二', '周三', '周四', '周五', '周六'];

  function twoDigits(value) {
    return value < 10 ? '0' + value : String(value);
  }

  function renderDate() {
    var element = $('#header-date');
    if (!element) return;
    var now = new Date();
    var hours = twoDigits(now.getHours());
    var minutes = twoDigits(now.getMinutes());
    var seconds = twoDigits(now.getSeconds());
    element.textContent =
      now.getMonth() + 1 + '月' + now.getDate() + '日 · ' + WEEKDAYS[now.getDay()] +
      ' · ' + hours + ':' + minutes + ':' + seconds;
    element.dateTime =
      now.getFullYear() + '-' + twoDigits(now.getMonth() + 1) + '-' + twoDigits(now.getDate()) +
      'T' + hours + ':' + minutes + ':' + seconds;
  }

  /* ── 全站文字 ───────────────────────────────────────────── */

  function hydrateContent() {
    var site = config.site || {};
    var hero = config.hero || {};
    var heroTitle = hero.title && typeof hero.title === 'object' ? hero.title : {};
    var footer = config.footer || {};

    var siteName = text(site.name, '一方');
    var tagline = text(site.tagline);
    var latinName = text(site.latinName);

    var titleTemplate = text(site.title);
    if (!titleTemplate) titleTemplate = tagline ? '{name} · {tagline}' : '{name}';
    var renderedTitle = format(titleTemplate, { name: siteName, tagline: tagline }).trim();
    if (renderedTitle) document.title = renderedTitle;

    var description = text(site.description);
    var descriptionMeta = $('meta[name="description"]');
    if (description && descriptionMeta) descriptionMeta.setAttribute('content', description);

    setText('[data-site-name]', siteName);
    setText('[data-site-latin]', latinName ? latinName + ' · INDEX' : 'INDEX');

    var siteIcon = $('#site-icon');
    if (siteIcon) {
      var iconName = text(site.icon, 'mark');
      siteIcon.setAttribute('data-icon', Object.prototype.hasOwnProperty.call(icons, iconName) ? iconName : 'mark');
    }

    var eyebrow = $('[data-hero-eyebrow]');
    if (eyebrow) {
      var eyebrowText = text(hero.eyebrow);
      eyebrow.textContent = eyebrowText;
      if (!eyebrowText && eyebrow.parentElement) eyebrow.parentElement.hidden = true;
    }

    setText('[data-hero-lead]', text(heroTitle.lead, '去你常去的'));
    setText('[data-hero-accent]', text(heroTitle.accent, '地方。'));
    setText(
      '[data-hero-description]',
      text(hero.description, '把工作、灵感与日常，收进一方小小的天地。每一次出发，都只需轻轻一点。')
    );

    setText('[data-links-title]', text(config.linksTitle, '常去的入口'));

    var year = String(new Date().getFullYear());
    var footerCopyright = $('[data-footer-copyright]');
    if (footerCopyright) {
      var copyright = text(footer.copyright, '© {year} {name}');
      footerCopyright.textContent = format(copyright, { year: year, name: siteName });
    }
    var footerMotto = $('[data-footer-text]');
    if (footerMotto) {
      var motto = text(footer.text);
      footerMotto.textContent = motto;
      footerMotto.hidden = !motto;
    }
  }

  /* ── 入口列表 ───────────────────────────────────────────── */

  function normalizeTone(tone) {
    return TONES.indexOf(tone) > -1 ? tone : 'blue';
  }

  function normalizeLink(item, index) {
    if (!item || typeof item !== 'object') {
      warn('links[' + index + '] 不是有效对象，已跳过。');
      return null;
    }
    var name = text(item.name);
    var rawUrl = text(item.url);
    if (!name || !rawUrl) {
      warn('links[' + index + '] 缺少 name 或 url，已跳过。');
      return null;
    }
    var parsed;
    try {
      parsed = new URL(rawUrl, window.location.href);
    } catch (error) {
      warn('links[' + index + '].url 无法解析，已跳过：' + rawUrl);
      return null;
    }
    if (parsed.protocol !== 'http:' && parsed.protocol !== 'https:') {
      warn('links[' + index + '].url 只支持 http / https，已跳过：' + rawUrl);
      return null;
    }
    return {
      name: name,
      description: text(item.description),
      url: parsed.href,
      icon: text(item.icon),
      tone: normalizeTone(item.tone),
    };
  }

  function createLinkCard(link, index) {
    var card = document.createElement('a');
    card.className = 'link-card tone-' + link.tone;
    card.href = link.url;
    card.target = '_blank';
    card.rel = 'noopener noreferrer';
    card.style.setProperty('--i', String(index));
    card.setAttribute('data-link-name', link.name);
    card.setAttribute(
      'aria-label',
      link.name + (link.description ? '：' + link.description : '') + '（在新标签页打开）'
    );

    var icon = document.createElement('span');
    icon.className = 'link-card__icon';
    icon.setAttribute('aria-hidden', 'true');
    icon.innerHTML = iconMarkup(link.icon);

    var body = document.createElement('span');
    body.className = 'link-card__body';
    var name = document.createElement('span');
    name.className = 'link-card__name';
    name.textContent = link.name;
    body.appendChild(name);
    if (link.description) {
      var description = document.createElement('span');
      description.className = 'link-card__desc';
      description.textContent = link.description;
      body.appendChild(description);
    }

    var arrow = document.createElement('span');
    arrow.className = 'link-card__arrow';
    arrow.setAttribute('aria-hidden', 'true');
    arrow.innerHTML = iconMarkup('arrow-up-right');

    card.appendChild(icon);
    card.appendChild(body);
    card.appendChild(arrow);
    return card;
  }

  function renderLinks() {
    var grid = $('#link-grid');
    var emptyState = $('#empty-state');
    var note = $('#links-note');
    if (!grid) return;

    var links = (Array.isArray(config.links) ? config.links : [])
      .map(normalizeLink)
      .filter(Boolean);

    grid.replaceChildren();
    grid.dataset.count = String(links.length);
    links.forEach(function (link, index) {
      grid.appendChild(createLinkCard(link, index));
    });

    var isEmpty = links.length === 0;
    grid.hidden = isEmpty;
    if (emptyState) emptyState.hidden = !isEmpty;

    if (note) {
      var noteTemplate = text(config.linksNote, '{count} 个入口');
      var noteText = format(noteTemplate, {
        count: links.length,
        countPadded: links.length < 10 ? '0' + links.length : String(links.length),
      });
      note.textContent = noteText;
      note.hidden = !text(noteTemplate);
    }
  }

  /* ── 搜索 ───────────────────────────────────────────────── */

  var searchForm = $('#search-form');
  var searchInput = $('#search-input');
  var searchHint = $('#search-hint');
  var searchEngineWrap = $('#search-engine-wrap');
  var searchEngine = $('#search-engine');
  var engines = [];
  var selectedEngineId = '';

  function normalizeEngines(rawEngines) {
    if (!Array.isArray(rawEngines)) return [];
    var result = [];
    rawEngines.forEach(function (item, index) {
      if (!item || typeof item !== 'object') {
        warn('search.engines[' + index + '] 不是有效对象，已跳过。');
        return;
      }
      var name = text(item.name);
      var url = text(item.url);
      if (!name || !url || url.indexOf('{query}') === -1) {
        warn('search.engines[' + index + '] 需要 name，以及包含 {query} 的 url，已跳过。');
        return;
      }
      if (!/^https?:\/\//i.test(url)) {
        warn('search.engines[' + index + '].url 只支持 http / https，已跳过。');
        return;
      }
      var id = text(item.id) || 'engine-' + (index + 1);
      if (result.some(function (engine) { return engine.id === id; })) {
        warn('search.engines[' + index + '] 的 id 重复，已跳过：' + id);
        return;
      }
      result.push({ id: id, name: name, url: url });
    });
    return result;
  }

  function findEngine(id) {
    return engines.filter(function (engine) { return engine.id === id; })[0] || null;
  }

  function syncEngineOptions(useSaved) {
    if (!searchEngine) return;
    var preferred = useSaved ? findEngine(storageGet(ENGINE_KEY)) : null;
    if (!preferred) preferred = findEngine(selectedEngineId);
    if (!preferred) preferred = findEngine(text((config.search || {}).defaultEngine));
    if (!preferred) preferred = engines[0];
    selectedEngineId = preferred ? preferred.id : '';
    searchEngine.value = selectedEngineId;
  }

  function getDirectUrl(value) {
    var candidate = value.trim();
    if (!candidate || /\s/.test(candidate)) return null;

    if (/^https?:\/\//i.test(candidate)) {
      try {
        var explicit = new URL(candidate);
        if (explicit.protocol === 'http:' || explicit.protocol === 'https:') return explicit.href;
      } catch (error) {
        return null;
      }
      return null;
    }

    // 带其他协议的输入（如 ftp:、javascript:）一律交给搜索引擎处理，不直接访问。
    if (/^[a-z][a-z0-9+.-]*:/i.test(candidate)) return null;

    var looksLikeHost =
      /^(?:localhost|(?:[a-z0-9-]+\.)+[a-z0-9-]+|(?:\d{1,3}\.){3}\d{1,3})(?::\d+)?(?:[/?#].*)?$/i.test(
        candidate
      );
    if (!looksLikeHost) return null;

    try {
      return new URL('https://' + candidate).href;
    } catch (error) {
      return null;
    }
  }

  function resolveSearchTarget(rawValue) {
    var value = rawValue.trim();
    if (!value) return null;
    var direct = getDirectUrl(value);
    if (direct) return direct;
    var engine = findEngine(selectedEngineId) || engines[0];
    if (!engine) return null;
    return engine.url.replace('{query}', encodeURIComponent(value));
  }

  function initSearch() {
    var search = config.search || {};
    engines = normalizeEngines(search.engines);

    if (!searchForm || search.enabled === false || engines.length === 0) {
      if (searchForm) searchForm.hidden = true;
      if (searchHint) searchHint.hidden = true;
      return;
    }

    if (searchInput) {
      searchInput.placeholder = text(search.placeholder, '搜索网页，或输入网址…');
    }
    if (searchHint) {
      var prefersTouchHint =
        window.matchMedia && window.matchMedia('(hover: none) and (pointer: coarse)').matches;
      var hintText = prefersTouchHint && text(search.hintTouch) ? text(search.hintTouch) : text(search.hint);
      searchHint.textContent = hintText;
      searchHint.hidden = !hintText;
    }

    if (searchEngine && searchEngineWrap) {
      engines.forEach(function (engine) {
        var option = document.createElement('option');
        option.value = engine.id;
        option.textContent = engine.name;
        searchEngine.appendChild(option);
      });
      searchEngineWrap.hidden = engines.length < 2;
      syncEngineOptions(true);
      searchEngine.addEventListener('change', function () {
        selectedEngineId = searchEngine.value;
        storageSet(ENGINE_KEY, selectedEngineId);
      });
    }

    searchForm.addEventListener('submit', function (event) {
      event.preventDefault();
      var target = resolveSearchTarget(searchInput ? searchInput.value : '');
      if (!target) {
        if (searchInput) searchInput.focus();
        return;
      }
      window.open(target, '_blank', 'noopener,noreferrer');
    });

    if (searchInput) {
      searchInput.addEventListener('keydown', function (event) {
        if (event.isComposing) return;
        if (event.key !== 'Escape') return;
        if (searchInput.value) {
          searchInput.value = '';
          event.preventDefault();
        } else {
          searchInput.blur();
        }
      });
    }
  }

  function handleGlobalShortcut(event) {
    if (event.defaultPrevented || event.isComposing) return;
    if (event.ctrlKey || event.metaKey || event.altKey) return;
    if (event.key !== '/' || !searchForm || searchForm.hidden || !searchInput) return;
    var target = event.target;
    if (target && target.closest) {
      if (target.closest('input, textarea, select, [contenteditable="true"]')) return;
    }
    event.preventDefault();
    searchInput.focus();
    searchInput.select();
  }

  /* ── 其他标签页的同步 ───────────────────────────────────── */

  function handleStorage(event) {
    if (event.key === THEME_KEY) {
      var fallback = normalizeMode((config.appearance || {}).defaultMode) || 'system';
      var nextMode = normalizeMode(event.newValue) || fallback;
      applyTheme(nextMode, false);
    }
    if (event.key === ENGINE_KEY && engines.length && searchEngine) {
      syncEngineOptions(true);
    }
  }

  /* ── 启动 ───────────────────────────────────────────────── */

  initTheme();
  hydrateContent();
  hydrateIcons(document);
  renderDate();
  renderLinks();
  initSearch();

  document.addEventListener('keydown', handleGlobalShortcut);
  window.addEventListener('storage', handleStorage);
  window.setInterval(renderDate, 1000);
  document.addEventListener('visibilitychange', function () {
    if (!document.hidden) renderDate();
  });
})();
