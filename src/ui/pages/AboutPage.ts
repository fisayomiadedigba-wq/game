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

        <!-- Ad Banner 300x100 -->
        <div class="ad-banner-inline" style="margin: 16px 0; display: flex; justify-content: center;">
          <div id="hilltopads-banner-about" class="ad-placeholder-300x100" style="width: 300px; height: 100px; background: linear-gradient(135deg, rgba(36, 58, 115, 0.05) 0%, rgba(161, 227, 249, 0.05) 100%); border: 2px dashed var(--card-border); border-radius: 8px; display: flex; align-items: center; justify-content: center; color: var(--text-muted); font-size: 14px; font-weight: 600;">
            Ad 300×100
          </div>
        </div>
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
