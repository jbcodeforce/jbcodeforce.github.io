document$.subscribe(function() {
  document.querySelectorAll('pre code.language-abc').forEach(function(block) {
    const abcText = block.textContent;
    const container = document.createElement('div');
    block.parentElement.replaceWith(container);
    ABCJS.renderAbc(container, abcText, { responsive: "resize" });
  });
});
