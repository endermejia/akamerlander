import {
  getEffectiveDate,
  getGlobalBannerState,
  getSectorBannerState,
  getSectorRegulation,
  type SectorRegId,
} from '../data/regulations';

function swapBadgeClass(el: Element, status: 'open' | 'partial' | 'restricted') {
  el.classList.remove('badge-open', 'badge-partial', 'badge-restricted');
  if (status === 'open') el.classList.add('badge-open');
  else if (status === 'partial') el.classList.add('badge-partial');
  else el.classList.add('badge-restricted');
}

function swapStatusClass(el: Element, status: 'open' | 'partial' | 'restricted') {
  el.classList.remove('status-open', 'status-partial', 'status-restricted');
  el.classList.add(`status-${status}`);
}

function renderTagList(ul: Element | null, items: string[]) {
  if (!ul) return;
  ul.innerHTML = '';
  for (const text of items) {
    const li = document.createElement('li');
    li.textContent = text;
    ul.appendChild(li);
  }
}

export function applyLiveRegulations() {
  const now = getEffectiveDate();

  // Badges
  document.querySelectorAll('[data-reg-badge]').forEach((el) => {
    const id = el.getAttribute('data-reg-badge') as SectorRegId | null;
    if (!id) return;
    const st = getSectorRegulation(id, now);
    const isShort = el.hasAttribute('data-reg-short');
    const prefix = el.hasAttribute('data-reg-dot') ? '● ' : '';
    el.textContent = `${prefix}${isShort ? st.shortLabel : st.label}`;
    swapBadgeClass(el, st.status);
  });

  // Notes
  document.querySelectorAll('[data-reg-note]').forEach((el) => {
    const id = el.getAttribute('data-reg-note') as SectorRegId | null;
    if (!id) return;
    const st = getSectorRegulation(id, now);
    const strong = el.querySelector('strong');
    if (strong) {
      el.innerHTML = '';
      const s = document.createElement('strong');
      s.textContent = `Estado (${st.year}): `;
      el.appendChild(s);
      el.appendChild(document.createTextNode(st.note));
    } else {
      el.textContent = st.note;
    }
  });

  // Panoramic hotspots, beacons, rail chips
  document.querySelectorAll('[data-reg-status-class]').forEach((el) => {
    const id = el.getAttribute('data-reg-status-class') as SectorRegId | null;
    if (!id) return;
    const st = getSectorRegulation(id, now);
    swapStatusClass(el, st.status);
  });

  // Homepage cards / table rows open tag synchronization
  document.querySelectorAll('[data-reg-sector]').forEach((el) => {
    const id = el.getAttribute('data-reg-sector') as SectorRegId | null;
    if (!id) return;
    const st = getSectorRegulation(id, now);
    const rawTags = (el.getAttribute('data-tags') ?? '').split(/\s+/).filter(Boolean);
    const tagSet = new Set(rawTags);
    if (st.status === 'restricted') tagSet.delete('open');
    else tagSet.add('open');
    el.setAttribute('data-tags', Array.from(tagSet).join(' '));
  });

  // Buscador rows
  document.querySelectorAll('[data-reg-row]').forEach((el) => {
    const id = el.getAttribute('data-reg-row') as SectorRegId | null;
    if (!id) return;
    const st = getSectorRegulation(id, now);
    el.setAttribute('data-status', st.status === 'restricted' ? 'restricted' : 'open');
  });

  // Alert banners (global or sector-specific)
  document.querySelectorAll('[data-reg-banner]').forEach((aside) => {
    const sectorId = aside.getAttribute('data-reg-banner-sector') as SectorRegId | null;
    const state = sectorId ? getSectorBannerState(sectorId, now) : getGlobalBannerState(now);

    aside.classList.remove('is-open', 'is-restricted');
    aside.classList.add(state.variant === 'open' ? 'is-open' : 'is-restricted');

    const badgeEl = aside.querySelector('[data-banner-badge]');
    if (badgeEl) {
      badgeEl.textContent = state.badgeText;
      swapBadgeClass(badgeEl, state.variant === 'open' ? 'open' : 'restricted');
    }

    const headlineEl = aside.querySelector('[data-banner-headline]');
    if (headlineEl) headlineEl.textContent = state.headline;

    const bodyEl = aside.querySelector('[data-banner-body]');
    if (bodyEl) bodyEl.textContent = state.body;

    const updateEl = aside.querySelector('[data-banner-update]') as HTMLElement | null;
    if (updateEl) {
      if (state.updateNote) {
        updateEl.innerHTML = '';
        const s = document.createElement('strong');
        s.textContent = 'ACTUALIZACIÓN: ';
        updateEl.appendChild(s);
        updateEl.appendChild(document.createTextNode(state.updateNote));
        updateEl.hidden = false;
      } else {
        updateEl.hidden = true;
      }
    }

    const restrictedBlock = aside.querySelector('[data-banner-restricted-wrap]') as HTMLElement | null;
    if (restrictedBlock) {
      restrictedBlock.hidden = state.restrictedList.length === 0;
      renderTagList(aside.querySelector('[data-banner-restricted-list]'), state.restrictedList);
    }

    const openListEl = aside.querySelector('[data-banner-open-list]');
    if (openListEl) {
      renderTagList(openListEl, state.openList);
    }

    const openHeadEl = aside.querySelector('[data-banner-open-head]');
    if (openHeadEl) {
      openHeadEl.textContent =
        state.variant === 'open'
          ? `✓ ABIERTOS (${now.getFullYear()})`
          : `✓ ABIERTOS AHORA (${now.getFullYear()})`;
    }
    const restrictedHeadEl = aside.querySelector('[data-banner-restricted-head]');
    if (restrictedHeadEl) {
      restrictedHeadEl.textContent = `✕ RESTRINGIDOS (ENE–JUN ${now.getFullYear()})`;
    }
  });

  window.dispatchEvent(new CustomEvent('regulations:updated', { detail: { date: now } }));
}

applyLiveRegulations();
