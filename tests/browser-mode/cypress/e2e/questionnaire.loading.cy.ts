describe('Questionnaire - Loading and Initial Question', () => {
  const questions = [
    {
      id: '1',
      title_key: 'GROUP_AGE',
      can_skip: true,
      answer_type: 'single',
      alternatives: [
        { id: '1', title_key: 'AGE_16_26' },
        { id: '2', title_key: 'AGE_30_49' },
        { id: '3', title_key: 'AGE_50_69' },
        { id: '4', title_key: 'AGE_70_PLUS' },
      ],
    },
    {
      id: '2',
      title_key: 'GROUP_GENDER',
      can_skip: false,
      answer_type: 'single',
      alternatives: [
        { id: '5', title_key: 'FEMALE' },
        { id: '6', title_key: 'MALE' },
      ],
    },
    {
      id: '3',
      title_key: 'GROUP_MAIN_GOAL',
      can_skip: false,
      answer_type: 'multiple',
      alternatives: [
        { id: '7', title_key: 'LOSE_WEIGHT' },
        { id: '8', title_key: 'MAINTAIN_WEIGHT' },
        { id: '9', title_key: 'GAIN_WEIGHT' },
      ],
    },
  ];

  it('renders the first question after fetching', () => {
    cy.intercept('GET', '**/questions', {
      statusCode: 200,
      body: questions,
      delay: 200,
    }).as('getQuestions');

    cy.visit('/');

    cy.wait('@getQuestions');

    // First question title is shown
    cy.contains('h2', 'GROUP_AGE').should('be.visible');
    // And an alternative is visible
    cy.contains('button', 'AGE_16_26').should('be.visible');
  });

  it('shows error UI when questions API fails', () => {
    cy.intercept('GET', '**/questions', { statusCode: 500, body: { message: 'server error' } }).as(
      'getQuestionsFail',
    );

    cy.visit('/');
    cy.wait('@getQuestionsFail');

    cy.contains('Fail to load question.', { timeout: 8000 }).should('be.visible');
  });
});
