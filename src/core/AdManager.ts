/**
 * AdManager - Handles ad integration for HilltopAds
 * Supports banner ads, video slider, in-page push, and rewarded video ads
 */

export type AdRewardType = 'undo' | 'hint' | 'shuffle' | 'continue' | 'extraLife';

export interface AdReward {
  type: AdRewardType;
  onReward: () => void;
  onError?: () => void;
}

export class AdManager {
  private static isAdShowing = false;
  private static bannerScriptLoaded = false;
  private static videoSliderScriptLoaded = false;
  private static pushScriptLoaded = false;
  private static videoSliderShown = false;
  private static videoSliderTimer: number | null = null;

  // HilltopAds VAST URLs
  private static readonly VIDEO_SLIDER_VAST_URL = 'https://funny-tooth.com/dbmhFXznd.GiNSvHZoG/UI/teUmq9RuHZjU_l-kHPaTqcC2YOdDVca0FNSD/k/tcNSz-YF4RNCzDQF1BMcwY';
  private static readonly REWARDED_VAST_URL = 'https://funny-tooth.com/dwmfF.z/dOGKNUvGZbGWUz/aeZmD9_u/ZGUolskUPOTtc/2yOADZc/0BNGDdk-tJNZzXYB4/N/zcQr1eMJwX';

  /**
   * Initialize the ad manager
   * Call this once during app initialization
   */
  public static init(): void {
    this.loadBannerScript();
    this.loadVideoSliderScript();
    this.loadPushScript();
  }

  /**
   * Load HilltopAds banner script for 300x100 banners
   * The script will automatically inject ads into elements with specific IDs
   */
  private static loadBannerScript(): void {
    if (this.bannerScriptLoaded) return;

    // Execute the HilltopAds banner script
    (function(jpat){
      var d = document,
          s = d.createElement('script'),
          l = d.currentScript || d.scripts[d.scripts.length - 1];
      (s as any).settings = jpat || {};
      s.src = "\/\/massivesalad.com\/bXXsV_s.dKGxl\/0XYYW-cs\/be\/mb9vuvZtU-l\/k\/PTTVct2hO\/DbcT0JO\/DTUitdNgzZYj4DN\/zNQe4WOyQH";
      s.async = true;
      s.referrerPolicy = 'no-referrer-when-downgrade';
      if (l.parentNode) {
        l.parentNode.insertBefore(s, l);
      }
    })({});

    this.bannerScriptLoaded = true;
    console.log('[AdManager] Banner script loaded');
  }

  /**
   * Load HilltopAds video slider script
   */
  private static loadVideoSliderScript(): void {
    if (this.videoSliderScriptLoaded) return;

    // Execute the HilltopAds video slider script
    (function(ydfuy){
      var d = document,
          s = d.createElement('script'),
          l = d.currentScript || d.scripts[d.scripts.length - 1];
      (s as any).settings = ydfuy || {};
      s.src = "\/\/massivesalad.com\/bCX.V\/sBdXGBlT0gYHW\/cx\/Ae\/mz9\/ugZFU\/l_khPUTrca2WOXDGcx0HMnDLk\/tGNFzyYY4ZNOzNQ\/xhMmw-";
      s.async = true;
      s.referrerPolicy = 'no-referrer-when-downgrade';
      if (l.parentNode) {
        l.parentNode.insertBefore(s, l);
      }
    })({});

    this.videoSliderScriptLoaded = true;
    console.log('[AdManager] Video slider script loaded');
  }

  /**
   * Load HilltopAds in-page push script
   */
  private static loadPushScript(): void {
    if (this.pushScriptLoaded) return;

    // Execute the HilltopAds in-page push script
    (function(yjbf){
      var d = document,
          s = d.createElement('script'),
          l = d.currentScript || d.scripts[d.scripts.length - 1];
      (s as any).settings = yjbf || {};
      s.src = "\/\/massivesalad.com\/bFXrVJs.d-GIl\/0TYMWncE\/qeumn9MuqZ\/UQldkfPaTBcD2DOzD\/cmz\/NYT\/MBtgNqzdY-4pNSzfMK1CNywD";
      s.async = true;
      s.referrerPolicy = 'no-referrer-when-downgrade';
      if (l.parentNode) {
        l.parentNode.insertBefore(s, l);
      }
    })({});

    this.pushScriptLoaded = true;
    console.log('[AdManager] Push script loaded');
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
      // Load VAST ad for rewarded content
      this.loadVASTAd(this.REWARDED_VAST_URL, reward);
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
    return this.bannerScriptLoaded || this.videoSliderScriptLoaded || this.pushScriptLoaded;
  }

  /**
   * Load VAST ad from URL
   * For HilltopAds VAST, we use an iframe to load the ad URL directly
   */
  private static loadVASTAd(vastUrl: string, reward: AdReward): void {
    const modalContent = document.querySelector('#ad-modal-overlay > div');
    if (!modalContent) return;

    // Remove the progress bar placeholder
    const placeholder = modalContent.querySelector('div[style*="background: #e0e0e0"]');
    if (placeholder) {
      placeholder.innerHTML = '';
      (placeholder as HTMLElement).style.height = '200px';
      (placeholder as HTMLElement).style.background = 'black';
      
      // Create iframe for VAST ad
      const iframe = document.createElement('iframe');
      iframe.style.cssText = 'width: 100%; height: 100%; border: none;';
      iframe.src = vastUrl;
      placeholder.appendChild(iframe);
    }

    // Update status text
    const statusText = document.getElementById('ad-status-text');
    if (statusText) {
      statusText.textContent = 'Playing ad...';
    }

    // Simulate ad completion after 5 seconds (real VAST would have callbacks)
    setTimeout(() => {
      console.log('[AdManager] VAST ad completed, granting reward');
      reward.onReward();
      this.isAdShowing = false;
      this.closeAdModal();
    }, 5000);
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
      bottom: -150px;
      right: 16px;
      width: 180px;
      height: 100px;
      background: white;
      border-radius: 12px;
      box-shadow: 0 8px 32px rgba(0, 0, 0, 0.2);
      z-index: 2000;
      transition: bottom 0.5s cubic-bezier(0.4, 0, 0.2, 1);
    `;

    // Create iframe for VAST video ad
    const iframe = document.createElement('iframe');
    iframe.style.cssText = 'width: 100%; height: 100%; border: none; border-radius: 12px;';
    iframe.src = this.VIDEO_SLIDER_VAST_URL;

    overlay.innerHTML = `
      <button id="video-slider-close" style="position: absolute; top: 6px; right: 6px; background: rgba(0,0,0,0.7); border: none; color: white; width: 20px; height: 20px; border-radius: 50%; cursor: pointer; font-size: 12px; display: flex; align-items: center; justify-content: center; z-index: 10;">×</button>
    `;
    
    overlay.appendChild(iframe);

    document.body.appendChild(overlay);

    // Slide up animation
    requestAnimationFrame(() => {
      overlay.style.bottom = '80px';
    });

    // Close handler
    const closeBtn = document.getElementById('video-slider-close');
    closeBtn?.addEventListener('click', () => {
      overlay.style.bottom = '-150px';
      setTimeout(() => {
        overlay.remove();
        this.isAdShowing = false;
      }, 500);
    });

    // Auto-hide after 10 seconds
    setTimeout(() => {
      if (document.body.contains(overlay)) {
        overlay.style.bottom = '-150px';
        setTimeout(() => {
          overlay.remove();
          this.isAdShowing = false;
        }, 500);
      }
    }, 10000);
  }
}
