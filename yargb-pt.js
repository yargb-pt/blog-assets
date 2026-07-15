// Language selection from URL
document.addEventListener("DOMContentLoaded", () => {
  const urlParams = new URLSearchParams(window.location.search);
  let lang = urlParams.get("lang");
  const validLanguages = ['pt', 'en'];
  if (!validLanguages.includes(lang)) {
    lang = 'pt';
  }
  if (lang) {
    ShowSelectedLanguage(lang);
  }
  // To Top button
  const toTopBtns = document.querySelectorAll(".ybp__to-top");
  window.addEventListener("scroll", () => {
    toTopBtns.forEach(btn => {
      btn.classList.toggle("visible", window.scrollY > 300);
    });
  });
  // Shared images
  document.addEventListener("DOMContentLoaded", function() {
  const sharedImages = document.querySelectorAll('.ybp-shared-img[src^="http"]');
    sharedImages.forEach(sourceImg => {
      const groupName = sourceImg.getAttribute('data-image-group');
      const realUrl = sourceImg.src;
      document.querySelectorAll(`.ybp-shared-img[data-image-group="${groupName}"][src=""]`).forEach(targetImg => {
        targetImg.src = realUrl;
      });
    });
  });
});
// Language selection onClick
function ShowSelectedLanguage(language) {
  const divPT = document.querySelectorAll('.pt');
  const divEN = document.querySelectorAll('.en');
  const allSections = [...divPT, ...divEN];

  allSections.forEach(section => {
    if (section.classList.contains(language)) {
      section.classList.remove('ybp__section--hidden');
    } else {
      section.classList.add('ybp__section--hidden');
    }
  });
  // Set subtitle
  const dataSource = document.getElementById('ybp-custom-subtitles');
  const subtitleTarget = document.getElementById('ybp-post-subtitle');
  if (dataSource && subtitleTarget) {
      const newSubtitle = dataSource.getAttribute(`data-sub-${language}`);      
      subtitleTarget.textContent = newSubtitle || "";
  }
}
// Copy snippet text
const originalSnippetText = document.getElementById('original-snippet-text').innerHTML;
document.querySelectorAll('.copy-snippet-text').forEach(span => {
  span.innerHTML = originalSnippetText;
});
// hifens não quebráveis
window.addEventListener('DOMContentLoaded', () => {  
  const substituirHifens = (elemento) => {
    elemento.childNodes.forEach(node => {
      if (node.nodeType === Node.TEXT_NODE) {
        node.textContent = node.textContent.replace(/(?<=[\w\d])-(?=[\w\d])/g, '\u2011');
      } else if (node.nodeType === Node.ELEMENT_NODE && node.nodeName !== 'SCRIPT' && node.nodeName !== 'STYLE') {
        substituirHifens(node);
      }
    });
  };
  document.querySelectorAll('p, h1, h2, h3, h4, h5, h6, li').forEach(substituirHifens);
});
