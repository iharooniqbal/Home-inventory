document.addEventListener('DOMContentLoaded', () => {
  HI.router.register('dashboard', el => HI.modules.dashboard.render(el));
  HI.router.register('items', el => HI.modules.items.render(el));
  HI.router.register('logs', el => HI.modules.logs.render(el));
  HI.router.register('settings', el => HI.modules.settings.render(el));
  HI.app.init();
});
