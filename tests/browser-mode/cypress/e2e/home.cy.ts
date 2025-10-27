describe('Home Page', () => {
  it('should display the app title', () => {
    // Stub posts to avoid external dependency for this check
    cy.intercept('GET', '**/posts', { statusCode: 200, body: [] }).as('getPosts');
    cy.visit('/');
    cy.wait('@getPosts');
    cy.getByTestId('home-title').should('be.visible').and('contain.text', 'Template project');
  });

  it('should render posts list when API returns data', () => {
    cy.intercept('GET', '**/posts', {
      statusCode: 200,
      body: [
        { id: 1, title: 'a title', views: 100 },
        { id: 2, title: 'another title', views: 200 },
      ],
    }).as('getPostsData');

    cy.visit('/');
    cy.wait('@getPostsData');

    cy.contains('legend', 'List Form').should('be.visible');
    cy.contains('a title').should('be.visible');
    cy.contains('another title').should('be.visible');
  });

  it('should show empty state when API returns empty array', () => {
    cy.intercept('GET', '**/posts', { statusCode: 200, body: [] }).as('getPostsEmpty');

    cy.visit('/');
    cy.wait('@getPostsEmpty');

    cy.contains('No data.').should('be.visible');
  });

  it('should show error and allow retry to fetch posts', () => {
    // First, fail the request
    cy.intercept('GET', '**/posts', { statusCode: 500, body: { message: 'server error' } }).as(
      'getPostsFail',
    );

    cy.visit('/');
    cy.wait('@getPostsFail');

    cy.get('[role="alert"]').should('be.visible').and('contain.text', 'Fail to load posts.');

    // Now make it succeed on retry
    cy.intercept('GET', '**/posts', {
      statusCode: 200,
      body: [
        { id: 1, title: 'a title', views: 100 },
        { id: 2, title: 'another title', views: 200 },
      ],
    }).as('getPostsOK');

    cy.contains('button', 'Try again').click();
    cy.wait('@getPostsOK');

    cy.contains('a title').should('be.visible');
    cy.contains('another title').should('be.visible');
  });
});
