/// <reference types="cypress" />

declare global {
  namespace Cypress {
    interface Chainable {
      /**
       * Get element by data-cy-testid attribute
       * @example cy.getByTestId('home-title')
       */
      getByTestId<E extends Node = HTMLElement>(testId: string): Chainable<JQuery<E>>;
    }
  }
}

export {};
