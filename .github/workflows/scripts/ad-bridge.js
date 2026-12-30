(() => {
  if (window.AdBridge) return;
  window.AdBridge = {
    showRewarded(placement) {
      return new Promise((resolve) => {
        if (window.AndroidBridge && typeof window.AndroidBridge.showRewarded === 'function') {
          window.__adDone = (ok) => resolve(Boolean(ok));
          window.AndroidBridge.showRewarded(String(placement || 'reward'));
          return;
        }
        resolve(true);
      });
    }
  };
})();
