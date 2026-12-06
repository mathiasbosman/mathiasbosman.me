import { primaryNavigationAnchors, rootPage, sectionIds } from '../config.ts';

describe('One-page portfolio happy path', () => {
  beforeEach(() => {
    cy.visit(rootPage);
  });

  it('renders the complete portfolio on the root page', () => {
    cy.location('pathname').should('eq', rootPage);
    cy.get('main#main-content > section').should('have.length', sectionIds.length);

    sectionIds.forEach((sectionId) => {
      cy.get(`main#main-content > section#${sectionId}`).should('exist');
    });
  });

  context('Desktop navigation', { viewportWidth: 1024, viewportHeight: 900 }, () => {
    it('moves between sections with primary anchor links', () => {
      primaryNavigationAnchors.forEach((anchor) => {
        cy.get(`nav[aria-label="Primary navigation"] a[href="${anchor}"]`).click();
        cy.location('pathname').should('eq', rootPage);
        cy.location('hash').should('eq', anchor);
        cy.get(anchor).should('be.visible');
      });
    });

    it('returns to the hero from the footer', () => {
      cy.get('a[href="#contact"]').filter(':visible').first().click();
      cy.get('footer a[href="#top"]').contains('Back to top').click();

      cy.location('hash').should('eq', '#top');
      // The header is sticky, so it is always visible: assert the page actually scrolled back up.
      cy.window().its('scrollY').should('eq', 0);
    });

    it('switches themes and remembers the choice', () => {
      cy.get('button[aria-label="Switch to dark mode"]')
        .should('have.attr', 'aria-pressed', 'false')
        .click()
        .should('have.attr', 'aria-label', 'Switch to light mode')
        .and('have.attr', 'aria-pressed', 'true');

      cy.get('html').should('have.class', 'dark');
      cy.window().its('localStorage.theme').should('eq', 'dark');

      cy.reload();
      cy.get('html').should('have.class', 'dark');
      cy.get('button[aria-label="Switch to light mode"]').click();
      cy.get('html').should('not.have.class', 'dark');
    });
  });

  context('Mobile navigation', { viewportWidth: 375, viewportHeight: 812 }, () => {
    it('shows the primary navigation and keeps the main call to action available', () => {
      cy.get('nav[aria-label="Primary navigation"]').should('be.visible');
      cy.get('a[href="#work"]').contains('Explore my work').click();

      cy.location('hash').should('eq', '#work');
      cy.get('#work').should('be.visible');
    });
  });
});
