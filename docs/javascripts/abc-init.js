document$.subscribe(function () {
  document.querySelectorAll('pre.abc').forEach(function (pre) {
    const abcText = pre.textContent;
    const container = document.createElement('div');
    container.className = 'abc-score';
    pre.replaceWith(container);
    ABCJS.renderAbc(container, abcText, { responsive: 'resize' });
  });
});
