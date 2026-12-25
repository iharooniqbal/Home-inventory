const HI = window.HI || {};
HI.app = {
  init() {
    this.applyTheme();
    document.addEventListener('click', e => {
      if (e.target.closest('#nav-toggle')) document.body.classList.toggle('nav-open');
      if (e.target.closest('.nav-link')) document.body.classList.remove('nav-open');
    });
    HI.router.init();
  },
  applyTheme() {
    let t = HI.storage.getSettings().theme || 'system';
    if (t === 'system') t = matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
    document.documentElement.setAttribute('data-theme', t);
  },
  setTheme(theme) {
    const s = HI.storage.getSettings(); s.theme = theme; HI.storage.saveSettings(s); this.applyTheme();
  },
  loadSample() {
    HI.storage.saveItems([
      { id: 'i1', name: 'Sample Item 1', category: 'demo', notes: 'Demo for HomeInventory' },
      { id: 'i2', name: 'Sample Item 2', category: 'demo', notes: '' }
    ]);
    HI.storage.saveLogs([
      { id: 'l1', title: 'Sample log', date: new Date().toISOString().slice(0,10), notes: 'Sample entry' }
    ]);
    HI.utils.toast('Sample data loaded', 'success');
    HI.router.navigate('dashboard');
  }
};
window.HI = HI;
