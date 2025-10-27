describe('Questionnaire - CTA Rendering and Intercepts', () => {
  const questions = [
    {
      id: '1',
      title_key: 'GROUP_AGE',
      can_skip: true,
      answer_type: 'single',
      alternatives: [
        { id: '1', title_key: 'AGE_16_26' },
        { id: '2', title_key: 'AGE_30_49' },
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
  ];

  function answerAllQuestions() {
    // Q1
    cy.contains('h2', 'GROUP_AGE');
    cy.contains('button', 'AGE_16_26').click();
    // Q2
    cy.contains('h2', 'GROUP_GENDER');
    cy.contains('button', 'FEMALE').click();
  }

  beforeEach(() => {
    cy.intercept('GET', '**/questions', { statusCode: 200, body: questions }).as('getQuestions');
  });

  it('after completing questionnaire shows CTA Control by default API', () => {
    // Default json-server db.json returns { type: 'control' }
    cy.intercept('GET', '**/cta-type', { statusCode: 200, body: { type: 'control' } }).as(
      'getCtaControl',
    );

    cy.visit('/');
    cy.wait('@getQuestions');
    answerAllQuestions();

    cy.wait('@getCtaControl');
    cy.contains('Control CTA').should('be.visible');
  });

  it('intercepts CTA to show ControlB', () => {
    cy.intercept('GET', '**/cta-type', { statusCode: 200, body: { type: 'controlB' } }).as(
      'getCtaControlB',
    );

    cy.visit('/');
    cy.wait('@getQuestions');
    answerAllQuestions();

    cy.wait('@getCtaControlB');
    cy.contains('Control B CTA').should('be.visible');
  });

  it('intercepts CTA to show ControlC', () => {
    cy.intercept('GET', '**/cta-type', { statusCode: 200, body: { type: 'controlC' } }).as(
      'getCtaControlC',
    );

    cy.visit('/');
    cy.wait('@getQuestions');
    answerAllQuestions();

    cy.wait('@getCtaControlC');
    cy.contains('Control C CTA').should('be.visible');
  });
});
