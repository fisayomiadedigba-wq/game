/**
 * AdManager - Handles rewarded video ad integration
 * Currently supports Monetag (can be extended for other networks)
 */

export type AdRewardType = 'undo' | 'hint' | 'shuffle' | 'continue' | 'extraLife';

export interface AdReward {
  type: AdRewardType;
  onReward: () => void;
  onError?: () => void;
}

export class AdManager {
  private static isAdShowing = false;
  private static adScriptLoaded = false;
  private static monetagZoneId: string | null = null;
  private static videoSliderShown = false;
  private static videoSliderTimer: number | null = null;

  /**
   * Initialize the ad manager with your Monetag zone ID
   * Call this once during app initialization
   */
  public static init(zoneId: string): void {
    this.monetagZoneId = zoneId;
    this.loadAdScript();
  }

  /**
   * Load Monetag ad script (placeholder - replace with actual script when you have your zone ID)
   */
  private static loadAdScript(): void {
    if (this.adScriptLoaded || !this.monetagZoneId) return;

    // TODO: Replace with actual Monetag script when you have your zone ID
    // Example:
    // const script = document.createElement('script');
    // script.src = `https://your-monetag-script-url?zone=${this.monetagZoneId}`;
    // script.async = true;
    // document.head.appendChild(script);
    // script.onload = () => { this.adScriptLoaded = true; };

    console.log('[AdManager] Ad script would be loaded here with zone ID:', this.monetagZoneId);
    this.adScriptLoaded = true; // For testing purposes
  }

  /**
   * Show a rewarded video ad
   * @param reward - The reward to grant after ad completion
   */
  public static showRewardedAd(reward: AdReward): void {
    if (this.isAdShowing) {
      console.warn('[AdManager] Ad already showing');
      return;
    }

    this.isAdShowing = true;

    // Show a modal to indicate ad is playing
    this.showAdModal(reward.type, () => {
      // Ad completed callback
      if (!this.adScriptLoaded) {
        console.warn('[AdManager] Ad script not loaded, granting reward for testing');
        reward.onReward();
        this.isAdShowing = false;
        return;
      }

      // TODO: Replace with actual Monetag rewarded ad call
      // Example:
      // window.monetag?.showRewardedAd({
      //   zoneId: this.monetagZoneId,
      //   onReward: () => {
      //     reward.onReward();
      //     this.isAdShowing = false;
      //     this.closeAdModal();
      //   },
      //   onError: () => {
      //     console.error('[AdManager] Ad failed to show');
      //     reward.onError?.();
      //     this.isAdShowing = false;
      //     this.closeAdModal();
      //   },
      //   onClose: () => {
      //     this.isAdShowing = false;
      //     this.closeAdModal();
      //   }
      // });

      // Simulated ad for testing
      console.log('[AdManager] Showing rewarded ad for:', reward.type);
      setTimeout(() => {
        console.log('[AdManager] Ad completed, granting reward');
        reward.onReward();
        this.isAdShowing = false;
        this.closeAdModal();
      }, 3000);
    });
  }

  private static showAdModal(rewardType: AdRewardType, onShow: () => void): void {
    const overlay = document.createElement('div');
    overlay.id = 'ad-modal-overlay';
    overlay.style.cssText = `
      position: fixed;
      inset: 0;
      background: rgba(0, 0, 0, 0.8);
      backdrop-filter: blur(8px);
      z-index: 2000;
      display: flex;
      align-items: center;
      justify-content: center;
    `;

    const content = document.createElement('div');
    content.style.cssText = `
      background: white;
      padding: 40px;
      border-radius: 20px;
      text-align: center;
      max-width: 320px;
      position: relative;
    `;

    const rewardText = {
      undo: 'Undo your last move',
      hint: 'Get a hint',
      shuffle: 'Shuffle the board',
      continue: 'Continue playing',
      extraLife: 'Get an extra life'
    }[rewardType];

    content.innerHTML = `
      <button id="ad-close-btn" style="position: absolute; top: 12px; right: 12px; background: none; border: none; font-size: 24px; cursor: pointer; color: #999; padding: 4px;">×</button>
      <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="margin-bottom: 16px; color: #243A73;">
        <rect x="2" y="3" width="20" height="14" rx="2" ry="2"></rect>
        <line x1="8" y1="21" x2="16" y2="21"></line>
        <line x1="12" y1="17" x2="12" y2="21"></line>
      </svg>
      <h3 style="font-size: 20px; font-weight: 700; margin-bottom: 8px; color: #1a1a1a;">Watch Ad</h3>
      <p style="font-size: 14px; color: #666; margin-bottom: 20px;">Watch a short ad to ${rewardText}</p>
      <div id="ad-status-text" style="font-size: 14px; color: #999; margin-bottom: 12px;">Loading ad...</div>
      <div style="width: 100%; height: 4px; background: #e0e0e0; border-radius: 2px; overflow: hidden;">
        <div id="ad-progress" style="width: 0%; height: 100%; background: #243A73; transition: width 0.1s linear;"></div>
      </div>
    `;

    overlay.appendChild(content);
    document.body.appendChild(overlay);

    // Close button handler
    const closeBtn = document.getElementById('ad-close-btn');
    closeBtn?.addEventListener('click', () => {
      this.closeAdModal();
      this.isAdShowing = false;
    });

    // Animate progress bar
    setTimeout(() => {
      const progressBar = document.getElementById('ad-progress');
      const statusText = document.getElementById('ad-status-text');
      if (progressBar) {
        progressBar.style.width = '100%';
        progressBar.style.transition = 'width 3s linear';
      }
      if (statusText) {
        statusText.textContent = 'Playing ad...';
      }
    }, 100);

    onShow();
  }

  private static closeAdModal(): void {
    const overlay = document.getElementById('ad-modal-overlay');
    if (overlay) {
      overlay.remove();
    }
  }

  /**
   * Check if an ad is currently showing
   */
  public static isAdCurrentlyShowing(): boolean {
    return this.isAdShowing;
  }

  /**
   * Check if ads are ready to show
   */
  public static isReady(): boolean {
    return this.adScriptLoaded;
  }

  /**
   * Show video slider ad during gameplay
   * Call this when gameplay starts
   */
  public static scheduleVideoSlider(delayMs: number = 120000): void {
    if (this.videoSliderTimer) {
      clearTimeout(this.videoSliderTimer);
    }
    
    this.videoSliderTimer = window.setTimeout(() => {
      if (!this.videoSliderShown && !this.isAdShowing) {
        this.showVideoSlider();
      }
    }, delayMs);
  }

  /**
   * Cancel scheduled video slider
   * Call this when gameplay ends
   */
  public static cancelVideoSlider(): void {
    if (this.videoSliderTimer) {
      clearTimeout(this.videoSliderTimer);
      this.videoSliderTimer = null;
    }
  }

  private static showVideoSlider(): void {
    this.videoSliderShown = true;
    this.isAdShowing = true;

    const overlay = document.createElement('div');
    overlay.id = 'video-slider-overlay';
    overlay.style.cssText = `
      position: fixed;
      bottom: -300px;
      right: 16px;
      width: 320px;
      height: 180px;
      background: white;
      border-radius: 12px;
      box-shadow: 0 8px 32px rgba(0, 0, 0, 0.2);
      z-index: 2000;
      transition: bottom 0.5s cubic-bezier(0.4, 0, 0.2, 1);
    `;

    overlay.innerHTML = `
      <button id="video-slider-close" style="position: absolute; top: 8px; right: 8px; background: rgba(0,0,0,0.5); border: none; color: white; width: 24px; height: 24px; border-radius: 50%; cursor: pointer; font-size: 14px; display: flex; align-items: center; justify-content: center;">×</button>
      <div style="width: 100%; height: 100%; background: linear-gradient(135deg, #243A73 0%, #3A86FF 100%); border-radius: 12px; display: flex; align-items: center; justify-content: center; color: white; font-size: 14px; font-weight: 600;">
        Video Slider Ad (320×180)
      </div>
    `;

    document.body.appendChild(overlay);

    // Slide up animation
    requestAnimationFrame(() => {
      overlay.style.bottom = '80px';
    });

    // Close handler
    const closeBtn = document.getElementById('video-slider-close');
    closeBtn?.addEventListener('click', () => {
      overlay.style.bottom = '-300px';
      setTimeout(() => {
        overlay.remove();
        this.isAdShowing = false;
      }, 500);
    });

    // Auto-hide after 10 seconds
    setTimeout(() => {
      if (document.body.contains(overlay)) {
        overlay.style.bottom = '-300px';
        setTimeout(() => {
          overlay.remove();
          this.isAdShowing = false;
        }, 500);
      }
    }, 10000);
  }
}
