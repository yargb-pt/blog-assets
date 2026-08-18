// --- FUNÇÕES GLOBAIS (Não precisam de esperar pelo HTML) ---

// Seleção de idioma onClick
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

  // Alterar subtítulo dinâmico
  const dataSource = document.getElementById('ybp-custom-subtitles');
  const subtitleTarget = document.getElementById('ybp-post-subtitle');
  if (dataSource && subtitleTarget) {
    const newSubtitle = dataSource.getAttribute(`data-sub-${language}`);      
    subtitleTarget.textContent = newSubtitle || "";
  }
}


// --- INICIALIZAÇÃO (Corre quando o HTML está pronto) ---

document.addEventListener("DOMContentLoaded", () => {

  // 1. Seleção de idioma a partir do URL
  const urlParams = new URLSearchParams(window.location.search);
  let lang = urlParams.get("lang");
  const validLanguages = ['pt', 'en'];
  
  if (!validLanguages.includes(lang)) {
    lang = 'pt';
  }
  
  if (lang) {
    ShowSelectedLanguage(lang);
  }

  // 2. Botão de voltar ao topo (Scroll)
  const toTopBtns = document.querySelectorAll(".ybp__to-top");
  window.addEventListener("scroll", () => {
    toTopBtns.forEach(btn => {
      btn.classList.toggle("visible", window.scrollY > 300);
    });
  });

  // 3. Imagens partilhadas (Shared images)
  const sharedImages = document.querySelectorAll('.ybp-shared-img[src^="http"]');
  sharedImages.forEach(sourceImg => {
    const groupName = sourceImg.getAttribute('data-image-group');
    const realUrl = sourceImg.src;
    document.querySelectorAll(`.ybp-shared-img[data-image-group="${groupName}"][src=""]`).forEach(targetImg => {
      targetImg.src = realUrl;
    });
  });

  // 4. Copiar texto do snippet (Seguro contra erros de elemento inexistente)
  const originalSnippetElement = document.getElementById('original-snippet-text');
  if (originalSnippetElement) {
    const originalSnippetText = originalSnippetElement.innerHTML;
    document.querySelectorAll('.copy-snippet-text').forEach(span => {
      span.innerHTML = originalSnippetText;
    });
  }

  // 5. Substituição de hífens não quebráveis (Automático)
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

  // 6. Web Component (imagens com link automático)
  if (!customElements.get('img-link')) {
    customElements.define('img-link', class extends HTMLElement {
      connectedCallback() {
        const src = this.getAttribute('src') || '';
        const alt = this.getAttribute('alt') || '';
        this.innerHTML = `<a href="${src}" target="_blank" rel="noopener noreferrer"><img src="${src}" alt="${alt}"></a>`;
      }
    });
  }
  
});
