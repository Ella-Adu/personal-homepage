'use strict';

const loadIncludes = async (root = document) => {
  const includeElements = [...root.querySelectorAll('[data-include]')];

  await Promise.all(includeElements.map(async (element) => {
    const response = await fetch(element.dataset.include);

    if (!response.ok) {
      throw new Error(`Could not load ${element.dataset.include}`);
    }

    element.outerHTML = await response.text();
  }));

  if (document.querySelector('[data-include]')) {
    await loadIncludes(document);
  }
};

const loadScript = (src) => new Promise((resolve, reject) => {
  const script = document.createElement('script');
  script.src = src;
  script.onload = resolve;
  script.onerror = reject;
  document.body.appendChild(script);
});

document.addEventListener('DOMContentLoaded', async () => {
  try {
    await loadIncludes();
    await loadScript('./assets/js/script.js');
  } catch (error) {
    console.error(error);
  }
});
