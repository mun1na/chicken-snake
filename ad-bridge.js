window.AdBridge = {
  enabled: false,
  isReady: true,
  async showRewarded() {
    return { shown: false, rewarded: true, reason: "ad_free_build" };
  },
  async showInterstitial() {
    return { shown: false, reason: "ad_free_build" };
  },
  async showBanner() {
    return { shown: false, reason: "ad_free_build" };
  },
  async hideBanner() {
    return { hidden: true };
  }
};
