describe("Portfolio AI-Assisted Testing", () => {
  it("verifies portfolio navigation", () => {
    cy.visit("/");
    // Page URL changed.
    cy.url()
      .should('eq', 'http://localhost:5173/')
    // The 'About' navigation link is visible.
    cy.get('#root nav.nav-links a:nth-child(1)')
      .should(($el) => {
        expect($el).to.have.attr('href', '/about')
        expect($el).to.contain.text('About')
      })
    // The 'Projects' navigation link is visible.
    cy.get('#root a:nth-child(2)')
      .should(($el) => {
        expect($el).to.have.attr('href', '/projects')
        expect($el).to.contain.text('Projects')
      })
    // The 'Education' navigation link is visible.
    cy.get('#root nav.nav-links a:nth-child(3)')
      .should(($el) => {
        expect($el).to.have.attr('href', '/education')
        expect($el).to.contain.text('Education')
      })
    // The 'Services' navigation link is visible.
    cy.get('#root a:nth-child(4)')
      .should(($el) => {
        expect($el).to.have.attr('href', '/services')
        expect($el).to.contain.text('Services')
      })
    // The 'Contact' navigation link is visible.
    cy.get('#root a:nth-child(5)')
      .should(($el) => {
        expect($el).to.have.attr('href', '/contact')
        expect($el).to.contain.text('Contact')
      })
    
    cy.get('#root nav.nav-links a[href="/about"]').click();
    // Page URL changed.
    cy.url()
      .should('eq', 'http://localhost:5173/about')
    // The 'About' navigation link is now marked as active.
    cy.get('#root a[href="/about"]')
      .should(($el) => {
        expect($el).to.have.class('active')
        expect($el).to.have.attr('aria-current', 'page')
      })
    // The page title is now 'Making complex technology easier to trust.'
    cy.get('#main-content h1.page-title')
      .should('contain.text', 'Making complex technology easier to trust.')
    
    cy.get('#root a[href="/projects"]').click();
    // Page URL changed.
    cy.url()
      .should('eq', 'http://localhost:5173/projects')
    // The 'Projects' navigation link is now active.
    cy.get('#root a[href="/projects"]')
      .should(($el) => {
        expect($el).to.have.class('active')
        expect($el).to.have.attr('aria-current', 'page')
      })
    
    cy.get('#root a[href="/education"]').click();
    // Page URL changed.
    cy.url()
      .should('eq', 'http://localhost:5173/education')
    // The 'Projects' navigation link is no longer active.
    cy.get('#root a[href="/projects"]')
      .should(($el) => {
        expect($el).to.not.have.class('active')
        expect($el).to.not.have.attr('aria-current')
      })
    // The 'Education' navigation link is now active.
    cy.get('#root a[href="/education"]')
      .should(($el) => {
        expect($el).to.have.class('active')
        expect($el).to.have.attr('aria-current', 'page')
      })
    // The page title is now 'A technical foundation with a public-interest focus.'
    cy.get('#main-content h1.page-title')
      .should('contain.text', 'A technical foundation with a public-interest focus.')
    
    cy.get('#root a[href="/services"]').click();
    // Page URL changed.
    cy.url()
      .should('eq', 'http://localhost:5173/services')
    // The 'Services' navigation link is now marked as active.
    cy.get('#root a[href="/services"]')
      .should(($el) => {
        expect($el).to.have.class('active')
        expect($el).to.have.attr('aria-current', 'page')
      })
    // The page title is now 'Technical work grounded in people.'
    cy.get('#main-content h1.page-title')
      .should('contain.text', 'Technical work grounded in people.')
    
    cy.get('#root a[href="/contact"]').click();
    // Page URL changed.
    cy.url()
      .should('eq', 'http://localhost:5173/contact')
    // The 'Contact' navigation link is now active.
    cy.get('#root a[href="/contact"]')
      .should(($el) => {
        expect($el).to.have.class('active')
        expect($el).to.have.attr('aria-current', 'page')
      })
    // The page title is now 'Start with a practical question.'
    cy.get('#main-content h1.page-title')
      .should('contain.text', 'Start with a practical question.')
    
    cy.get('#root a[href="/signin"]').click();
    // Page URL changed.
    cy.url()
      .should('eq', 'http://localhost:5173/signin')
    // The 'Contact' navigation link is no longer active.
    cy.get('#root a[href="/contact"]')
      .should(($el) => {
        expect($el).to.not.have.class('active')
        expect($el).to.not.have.attr('aria-current')
      })
    // The 'Sign in' navigation link is now active.
    cy.get('#root a[href="/signin"]')
      .should(($el) => {
        expect($el).to.have.class('active')
        expect($el).to.have.attr('aria-current', 'page')
      })
    // The page title is now 'Sign in'.
    cy.get('#main-content h1.page-title')
      .should('contain.text', 'Sign in')
    
    cy.get('#root nav.nav-links a[href="/signup"]').click();
    // Page URL changed.
    cy.url()
      .should('eq', 'http://localhost:5173/signup')
    // The 'Sign in' navigation link is no longer active.
    cy.get('#root nav.nav-links a[href="/signin"]')
      .should(($el) => {
        expect($el).to.not.have.class('active')
        expect($el).to.not.have.attr('aria-current')
      })
    // The 'Sign up' navigation link is now active.
    cy.get('#root a[href="/signup"]')
      .should(($el) => {
        expect($el).to.have.class('active')
        expect($el).to.have.attr('aria-current', 'page')
      })
    // The page title is now 'Sign up'.
    cy.get('#main-content h1.page-title')
      .should('contain.text', 'Sign up')
    // The page description is now 'Create your portfolio account.'.
    cy.get('#main-content div.section-intro p')
      .should('contain.text', 'Create your portfolio account.')
    // The submit button text is now 'Sign up'.
    cy.get('#main-content button.primary-button')
      .should('contain.text', 'Sign up')
    
  });
});