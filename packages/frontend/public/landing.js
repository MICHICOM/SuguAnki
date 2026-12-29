// Introduction that the web version shows on the first visit, before the setup guide: what SuguAnki
// is, and how to get it on the visitor's device. Not shown when opened from the home screen.
// Used by app.js.
window.SuguAnkiLanding = (() => {
  const RELEASE_API = 'https://api.github.com/repos/MICHICOM/SuguAnki/releases/latest';

  function getDevice() {
    if (SuguAnkiSetup.isIos()) return 'ios';
    if (/Android/.test(navigator.userAgent)) return 'android';
    if (/Windows/.test(navigator.userAgent)) return 'windows';
    return 'other';
  }

  const isInstalled = () => !!navigator.standalone || matchMedia('(display-mode: standalone)').matches;

  // onStart(step): the visitor wants to use the web version; step of the setup guide to begin with
  function init({ state, t, setAppLang, onStart }) {
    const page = document.getElementById('landing');
    const downloadBtn = document.getElementById('landing-download-btn');
    const device = getDevice();
    const isOpen = () => !page.classList.contains('hide');

    function render() {
      if (!isOpen()) return;
      page.querySelectorAll('[data-landing-image]').forEach(img => {
        const src = `landing/${state.appLang}-${img.dataset.landingImage}.webp`;
        if (img.getAttribute('src') !== src) img.src = src;
      });
      page.querySelectorAll('[data-i18n-alt]').forEach(img => { img.alt = t(img.dataset.i18nAlt); });
      if (device === 'android' || device === 'windows') downloadBtn.textContent = t(`landing_download_${device}`);
    }

    function open() {
      page.querySelectorAll('[data-landing-for]').forEach(el => {
        el.classList.toggle('hide', !el.dataset.landingFor.split(' ').includes(device));
      });
      const own = page.querySelector(`[data-landing-device="${device}"]`);
      if (own) {
        own.classList.add('own');
        own.parentElement.prepend(own);
      }
      page.classList.remove('hide');
      document.body.classList.add('landing-open');
      render();
      findDownload();
    }

    function close() {
      page.classList.add('hide');
      document.body.classList.remove('landing-open');
      window.scrollTo(0, 0);
    }

    // Let the button download the file itself. Until that is known, it leads to the release page.
    async function findDownload() {
      const extension = { android: '.apk', windows: '.exe' }[device];
      if (!extension) return;
      try {
        const response = await fetch(RELEASE_API);
        if (!response.ok) return;
        const asset = (await response.json()).assets.find(a => a.name.endsWith(extension));
        if (!asset) return;
        downloadBtn.href = asset.browser_download_url;
        downloadBtn.removeAttribute('target');
      } catch (error) {
        console.warn('Latest release not found:', error.message);
      }
    }

    page.querySelectorAll('[data-landing-start]').forEach(btn => btn.addEventListener('click', () => {
      close();
      onStart(btn.dataset.landingStart);
    }));
    document.getElementById('landing-lang-btn').addEventListener('click', () => setAppLang(state.appLang === 'ja' ? 'en' : 'ja'));

    return { open, render, shouldOpen: () => !isInstalled() };
  }

  return { init };
})();
