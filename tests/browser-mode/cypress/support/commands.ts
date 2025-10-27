// Custom Cypress commands
// Selector helper for cy-testid
// Usage: cy.getByTestId('home-title')
Cypress.Commands.add('getByTestId', (testId: string, ...args) => {
  return cy.get(`[cy-testid="${testId}"]`, ...(args as any));
});

export {};
