describe('Questionnaire - Answering Flow', () => {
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

  beforeEach(() => {
    cy.intercept('GET', '**/questions', { statusCode: 200, body: questions }).as('getQuestions');
  });

  it('allows selecting an option for single-answer questions and advances', () => {
    cy.visit('/');
    cy.wait('@getQuestions');

    // Q1 (single, skippable): click an option
    cy.contains('h2', 'GROUP_AGE').should('be.visible');
    cy.contains('button', 'AGE_16_26').click();

    // Should advance to Q2
    cy.contains('h2', 'GROUP_GENDER').should('be.visible');
  });

  it('allows skipping a skippable question and advances to next', () => {
    cy.visit('/');
    cy.wait('@getQuestions');

    // Q1 skippable: click Skip
    cy.contains('h2', 'GROUP_AGE').should('be.visible');
    cy.contains('button', 'Skip').click();

    // Should advance to Q2
    cy.contains('h2', 'GROUP_GENDER').should('be.visible');
  });

  it('handles multiple-answer question: toggling, Next enabled when selected', () => {
    cy.visit('/');
    cy.wait('@getQuestions');

    // Go to Q3: answer Q1 and Q2
    cy.contains('h2', 'GROUP_AGE');
    cy.contains('button', 'AGE_16_26').click();
    cy.contains('h2', 'GROUP_GENDER');
    cy.contains('button', 'FEMALE').click();

    // Now Q3 (multiple, cannot skip)
    cy.contains('h2', 'GROUP_MAIN_GOAL').should('be.visible');

    // Next disabled initially
    cy.contains('button', 'Next').should('be.disabled');

    // Select two options
    cy.contains('label', 'LOSE_WEIGHT').click();
    cy.contains('label', 'GAIN_WEIGHT').click();

    // Next should be enabled
    cy.contains('button', 'Next').should('not.be.disabled');

    // Toggling off one still keeps at least one selected
    cy.contains('label', 'GAIN_WEIGHT').click();
    cy.contains('button', 'Next').should('not.be.disabled');

    // Proceed
    cy.contains('button', 'Next').click();

    // After this questionnaire should be complete (CTA or empty div rendered by questions)
    // The Questionnaire.tsx renders CTA area or blank div when complete; we won't assert CTA here.
  });
});
