import { I18n } from '../../core/i18n';
import { Storage } from '../../core/storage';
import { SoundManager } from '../../audio/SoundManager';
import { Router } from '../router';
import { Icons } from '../icons';
import { GameMode } from '../../core/types';

export function renderHomePage(): string {
  const data = Storage.getData();
  const activeGames = data.activeGames;
  const currentLang = data.settings.language || 'en';
  const currentWsLevel = Storage.getUnlockedWordSearchLevel(currentLang);

  // Check if any game is in progress for Continue Playing banner
  let continueMode: GameMode | null = null;
  const isGameActive = (g: any) => g && !g.won && !g.gameOver;
  if (isGameActive(activeGames.merge)) continueMode = 'merge';
  else if (isGameActive(activeGames.colorsort)) continueMode = 'colorsort';
  else if (isGameActive(activeGames.slide)) continueMode = 'slide';
  else if (isGameActive(activeGames.blockfit)) continueMode = 'blockfit';
  else if (isGameActive(activeGames.mahjong)) continueMode = 'mahjong';
  else if (isGameActive(activeGames.wordsearch)) continueMode = 'wordsearch';

  const continueBanner = continueMode ? `
    <div class="card" style="background: linear-gradient(135deg, rgba(36, 58, 115, 0.95), rgba(58, 134, 255, 0.9)); color: #FFFFFF; display: flex; justify-content: space-between; align-items: center;">
      <div>
        <div style="font-size: 11px; text-transform: uppercase; font-weight: 700; letter-spacing: 0.5px; opacity: 0.85;">${I18n.t('continue')}</div>
        <div style="font-size: 18px; font-weight: 800; margin-top: 2px;">${I18n.t((continueMode + 'Title') as any)}</div>
      </div>
      <button class="btn btn-accent" id="continue-game-btn" style="box-shadow: 0 4px 12px rgba(0,0,0,0.2);">
        ${Icons.play}
        <span>${I18n.t('resume')}</span>
      </button>
    </div>
  ` : '';

  return `
    <div class="page-home">
      ${continueBanner}

      <div style="margin-bottom: 16px;">
        <h2 style="font-size: 20px; font-weight: 800; margin-bottom: 4px;">${I18n.t('games')}</h2>
        <p style="font-size: 13px; color: var(--text-muted);">${I18n.t('tagline')}</p>
      </div>

      <div class="game-grid">
        <!-- MODE 1: Merge Numbers -->
        <div class="game-card" data-mode="merge">
          <div class="game-card-icon" style="background: #FEEBC8; color: #DD6B20;">
            ${Icons.mergeNumbers}
          </div>
          <div>
            <div class="game-card-title">${I18n.t('mergeTitle')}</div>
            <div class="game-card-sub">${I18n.t('mergeSubtitle')}</div>
          </div>
          <div style="display: flex; justify-content: space-between; align-items: center; margin-top: 10px;">
            <span style="font-size: 12px; font-weight: 600; color: var(--text-muted);">
              ${I18n.t('highScore')}: ${data.stats.merge.highScore}
            </span>
            <button class="btn btn-primary" style="padding: 6px 14px; font-size: 13px;">
              ${Icons.play}
              <span>${I18n.t('play')}</span>
            </button>
          </div>
        </div>

        <!-- MODE 2: Color Sort -->
        <div class="game-card" data-mode="colorsort">
          <div class="game-card-icon" style="background: #EBF8FF; color: #3182CE;">
            ${Icons.colorSort}
          </div>
          <div>
            <div class="game-card-title">${I18n.t('colorSortTitle')}</div>
            <div class="game-card-sub">${I18n.t('colorSortSubtitle')}</div>
          </div>
          <div style="display: flex; justify-content: space-between; align-items: center; margin-top: 10px;">
            <span style="font-size: 12px; font-weight: 600; color: var(--text-muted);">
              ${I18n.t('level')} ${data.colorSortUnlockedLevel}
            </span>
            <button class="btn btn-primary" style="padding: 6px 14px; font-size: 13px;">
              ${Icons.play}
              <span>${I18n.t('play')}</span>
            </button>
          </div>
        </div>

        <!-- MODE 3: Slide Puzzle -->
        <div class="game-card" data-mode="slide">
          <div class="game-card-icon" style="background: #FEFCBF; color: #D69E2E;">
            ${Icons.slidePuzzle}
          </div>
          <div>
            <div class="game-card-title">${I18n.t('slideTitle')}</div>
            <div class="game-card-sub">${I18n.t('slideSubtitle')}</div>
          </div>
          <div style="display: flex; justify-content: space-between; align-items: center; margin-top: 10px;">
            <span style="font-size: 12px; font-weight: 600; color: var(--text-muted);">
              ${data.stats.slide.gamesWon} ${I18n.t('puzzlesSolved')}
            </span>
            <button class="btn btn-primary" style="padding: 6px 14px; font-size: 13px;">
              ${Icons.play}
              <span>${I18n.t('play')}</span>
            </button>
          </div>
        </div>

        <!-- Ad Banner 300x100 -->
        <div class="ad-banner-inline" style="margin: 16px 0; display: flex; justify-content: center;">
          <div id="hilltopads-banner-home" class="ad-placeholder-300x100" style="width: 300px; height: 100px; background: linear-gradient(135deg, rgba(36, 58, 115, 0.05) 0%, rgba(161, 227, 249, 0.05) 100%); border: 2px dashed var(--card-border); border-radius: 8px; display: flex; align-items: center; justify-content: center; color: var(--text-muted); font-size: 14px; font-weight: 600;">
            Ad 300×100
          </div>
        </div>

        <!-- MODE 4: Block Fit -->
        <div class="game-card" data-mode="blockfit">
          <div class="game-card-icon" style="background: #E6FFFA; color: #319795;">
            ${Icons.blockFit}
          </div>
          <div>
            <div class="game-card-title">${I18n.t('blockFitTitle')}</div>
            <div class="game-card-sub">${I18n.t('blockFitSubtitle')}</div>
          </div>
          <div style="display: flex; justify-content: space-between; align-items: center; margin-top: 10px;">
            <span style="font-size: 12px; font-weight: 600; color: var(--text-muted);">
              ${I18n.t('highScore')}: ${data.stats.blockfit.highScore}
            </span>
            <button class="btn btn-primary" style="padding: 6px 14px; font-size: 13px;">
              ${Icons.play}
              <span>${I18n.t('play')}</span>
            </button>
          </div>
        </div>

        <!-- MODE 5: Mahjong Solitaire -->
        <div class="game-card" data-mode="mahjong">
          <div class="game-card-icon" style="background: #F3E8FF; color: #7C3AED;">
            ${Icons.mahjong}
          </div>
          <div>
            <div class="game-card-title">${I18n.t('mahjongTitle')}</div>
            <div class="game-card-sub">${I18n.t('mahjongSubtitle')}</div>
          </div>
          <div style="display: flex; justify-content: space-between; align-items: center; margin-top: 10px;">
            <span style="font-size: 12px; font-weight: 600; color: var(--text-muted);">
              ${I18n.t('level')} ${data.mahjongUnlockedLevel || 1}
            </span>
            <button class="btn btn-primary" style="padding: 6px 14px; font-size: 13px;">
              ${Icons.play}
              <span>${I18n.t('play')}</span>
            </button>
          </div>
        </div>

        <!-- MODE 6: Word Search -->
        <div class="game-card" data-mode="wordsearch">
          <div class="game-card-icon" style="background: #DCFCE7; color: #15803D;">
            ${Icons.wordSearch}
          </div>
          <div>
            <div class="game-card-title">${I18n.t('wordSearchTitle')}</div>
            <div class="game-card-sub">${I18n.t('wordSearchSubtitle')}</div>
          </div>
          <div style="display: flex; justify-content: space-between; align-items: center; margin-top: 10px;">
            <span style="font-size: 12px; font-weight: 600; color: var(--text-muted);">
              ${I18n.t('level')} ${currentWsLevel || 1}
            </span>
            <button class="btn btn-primary" style="padding: 6px 14px; font-size: 13px;">
              ${Icons.play}
              <span>${I18n.t('play')}</span>
            </button>
          </div>
        </div>
      </div>

      <!-- In-Page Push Notification -->
      <div id="in-page-push" class="in-page-push" style="position: fixed; bottom: 80px; right: 16px; max-width: 320px; background: var(--card-bg); border: 1px solid var(--card-border); border-radius: 12px; padding: 12px 16px; box-shadow: 0 4px 20px rgba(0,0,0,0.15); display: none; z-index: 1000; cursor: pointer;">
        <div style="display: flex; align-items: flex-start; gap: 12px;">
          <div style="width: 40px; height: 40px; background: linear-gradient(135deg, #243A73, #3A86FF); border-radius: 8px; display: flex; align-items: center; justify-content: center; flex-shrink: 0;">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="white" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <rect x="2" y="3" width="20" height="14" rx="2" ry="2"></rect>
              <line x1="8" y1="21" x2="16" y2="21"></line>
              <line x1="12" y1="17" x2="12" y2="21"></line>
            </svg>
          </div>
          <div style="flex: 1;">
            <div style="font-size: 13px; font-weight: 700; color: var(--text-main); margin-bottom: 4px;">🎮 More Games!</div>
            <div style="font-size: 12px; color: var(--text-muted);">Discover new puzzle games and challenges!</div>
          </div>
          <button id="push-close-btn" style="background: none; border: none; color: var(--text-muted); font-size: 18px; cursor: pointer; padding: 0; line-height: 1; flex-shrink: 0;">×</button>
        </div>
      </div>

      <!-- Quick links banner -->
      <div style="display: grid; grid-template-columns: repeat(2, 1fr); gap: 12px; margin-top: 20px;">
        <button class="btn btn-secondary" id="faq-quick-btn" style="justify-content: flex-start; padding: 12px;">
          ${Icons.help}
          <span>${I18n.t('faq')}</span>
        </button>
        <button class="btn btn-secondary" id="about-quick-btn" style="justify-content: flex-start; padding: 12px;">
          ${Icons.info}
          <span>${I18n.t('about')}</span>
        </button>
      </div>
    </div>
  `;
}

export function bindHomePageEvents(container: HTMLElement): void {
  container.querySelector('#continue-game-btn')?.addEventListener('click', () => {
    SoundManager.play('click');
    const data = Storage.getData();
    const isGameActive = (g: any) => g && !g.won && !g.gameOver;
    if (isGameActive(data.activeGames.merge)) Router.navigate('play', { mode: 'merge', difficulty: data.activeGames.merge?.mode });
    else if (isGameActive(data.activeGames.colorsort)) Router.navigate('play', { mode: 'colorsort', difficulty: data.activeGames.colorsort?.level });
    else if (isGameActive(data.activeGames.slide)) Router.navigate('play', { mode: 'slide', difficulty: data.activeGames.slide?.size });
    else if (isGameActive(data.activeGames.blockfit)) Router.navigate('play', { mode: 'blockfit' });
    else if (isGameActive(data.activeGames.mahjong)) Router.navigate('play', { mode: 'mahjong', difficulty: data.activeGames.mahjong?.level });
    else if (isGameActive(data.activeGames.wordsearch)) Router.navigate('play', { mode: 'wordsearch', difficulty: data.activeGames.wordsearch?.level });
  });

  container.querySelectorAll('[data-mode]').forEach(el => {
    el.addEventListener('click', () => {
      SoundManager.play('click');
      const mode = el.getAttribute('data-mode') as GameMode;
      if (mode) {
        Router.navigate('details', { mode });
      }
    });
  });

  container.querySelector('#faq-quick-btn')?.addEventListener('click', () => {
    SoundManager.play('click');
    Router.navigate('faq');
  });

  container.querySelector('#about-quick-btn')?.addEventListener('click', () => {
    SoundManager.play('click');
    Router.navigate('about');
  });

  // In-page push notification logic
  const pushEl = container.querySelector('#in-page-push') as HTMLElement;
  const closePushBtn = container.querySelector('#push-close-btn');
  
  // Show push after 5 seconds on page
  setTimeout(() => {
    if (pushEl && !sessionStorage.getItem('pushShown')) {
      pushEl.style.display = 'block';
      sessionStorage.setItem('pushShown', 'true');
      
      // Auto-hide after 8 seconds
      setTimeout(() => {
        if (pushEl) pushEl.style.display = 'none';
      }, 8000);
    }
  }, 5000);

  closePushBtn?.addEventListener('click', (e) => {
    e.stopPropagation();
    if (pushEl) pushEl.style.display = 'none';
  });

  pushEl?.addEventListener('click', () => {
    // Handle push click - could navigate to promo or external link
    if (pushEl) pushEl.style.display = 'none';
  });
}
