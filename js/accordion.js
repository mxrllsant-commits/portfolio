/**
 * Accordion behavior for qualificacoes.html
 * Gerencia abertura/fechamento exclusivo dos sections
 */

(function () {
  'use strict';

  function initAccordion() {
    const accordionPanel = document.querySelector('.accordion-panel');
    if (!accordionPanel) return;

    const mainSections = Array.from(
      accordionPanel.querySelectorAll('.course-group > details, .section > details.expandable')
    );

    mainSections.forEach((selected) => {
      const summary = selected.querySelector('summary.section-title');
      if (summary) {
        summary.setAttribute('aria-expanded', selected.open);
      }

      selected.addEventListener('toggle', () => {
        if (summary) {
          summary.setAttribute('aria-expanded', selected.open);
        }

        if (selected.open) {
          mainSections.forEach((item) => {
            if (item !== selected) {
              item.classList.add('accordion-hidden');
              item.open = false;
              const itemSummary = item.querySelector('summary.section-title');
              if (itemSummary) {
                itemSummary.setAttribute('aria-expanded', false);
              }
            }
          });
        } else {
          mainSections.forEach((item) => {
            item.classList.remove('accordion-hidden');
          });
        }
      });
    });
  }

  // Inicializa quando DOM pronto
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initAccordion);
  } else {
    initAccordion();
  }
})();