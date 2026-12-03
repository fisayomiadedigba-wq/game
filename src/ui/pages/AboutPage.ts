import { I18n } from '../../core/i18n';
import { SoundManager } from '../../audio/SoundManager';
import { Router } from '../router';
import { Icons } from '../icons';

export function renderAboutPage(): string {
  return `
    <div class="page-about">
      <div style="display: flex; align-items: center; gap: 12px; margin-bottom: 16px;">
        <button class="icon-btn" id="about-back-btn" aria-label="${I18n.t('back')}">
          ${Icons.back}
        </button>
        <div>
          <h2 style="font-size: 20px; font-weight: 800;">${I18n.t('aboutTitle')}</h2>
          <p style="font-size: 12px; color: var(--text-muted);">${I18n.t('aboutTagline')}</p>
        </div>
      </div>

      <div class="card">
        <div style="display: flex; align-items: center; gap: 14px; margin-bottom: 16px;">
          <div class="brand-logo" style="width: 52px; height: 52px;" aria-label="6 in 1! Logo" title="6 in 1!">
            ${Icons.logo}
          </div>
          <div>
            <h3 style="font-size: 18px; font-weight: 800;">6 in 1!</h3>
            <span style="font-size: 12px; font-weight: 700; background: var(--accent-color); color: #0D1B2A; padding: 2px 8px; border-radius: var(--radius-full);">
              v1.1.0 (Release)
            </span>
          </div>
        </div>

        <p style="font-size: 14px; line-height: 1.6; color: var(--text-main); margin-bottom: 18px;">
          ${I18n.t('aboutDesc')}
        </p>
      </div>
    </div>
  `;
}

export function bindAboutEvents(container: HTMLElement): void {
  container.querySelector('#about-back-btn')?.addEventListener('click', () => {
    SoundManager.play('click');
    Router.navigate('home');
  });
}
