const card = document.querySelector('.product-card');
const saveButton = document.getElementById('save-product');
const glowButton = document.getElementById('toggle-glow');

saveButton.addEventListener('click', () => {
  const saved = saveButton.getAttribute('aria-pressed') !== 'true';
  saveButton.setAttribute('aria-pressed', String(saved));
  saveButton.textContent = saved ? '已收藏 · 再按一次取消' : '收藏這副耳機';
  document.getElementById('save-status').textContent = saved
    ? '已加入這次瀏覽的收藏。'
    : '把喜歡的聲音，留在身邊。';
});

document.getElementById('replay').addEventListener('click', () => {
  card.classList.add('restarting');
  // 讓瀏覽器完成動畫清除，下一次套用時重新依序播放。
  void card.offsetWidth;
  card.classList.remove('restarting');
});

glowButton.addEventListener('click', () => {
  const paused = card.classList.toggle('glow-paused');
  glowButton.setAttribute('aria-pressed', String(paused));
  glowButton.textContent = paused ? '繼續文字發光' : '暫停文字發光';
});
