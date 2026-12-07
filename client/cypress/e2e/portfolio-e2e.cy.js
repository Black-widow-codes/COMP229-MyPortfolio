describe("Portfolio End-to-End Testing", () => {

  it("loads the portfolio homepage", () => {
    cy.visit("/");

    cy.get("h1")
      .should("contain.text", "Secure systems.");

    cy.contains("Meet Bryan").should("be.visible");
  });

  it("navigates through all public pages", () => {
    cy.visit("/");

    const pages = [
      ["About", "/about"],
      ["Projects", "/projects"],
      ["Education", "/education"],
      ["Services", "/services"],
      ["Contact", "/contact"]
    ];

    pages.forEach(([name, path]) => {
      cy.get("nav").contains("a", name).click();
      cy.location("pathname").should("eq", path);
      cy.get("h1").should("be.visible");
    });
  });

  it("loads projects from the database", () => {
    cy.intercept("GET", "/api/projects").as("projects");

    cy.visit("/projects");

    cy.wait("@projects")
      .its("response.statusCode")
      .should("be.oneOf", [200, 304]);

    cy.get(".project-card")
      .should("have.length.greaterThan", 0);
  });

  it("loads qualifications from the database", () => {
    cy.intercept("GET", "/api/qualifications")
      .as("qualifications");

    cy.visit("/education");

    cy.wait("@qualifications")
      .its("response.statusCode")
      .should("be.oneOf", [200, 304]);

    cy.get(".timeline-item")
      .should("have.length.greaterThan", 0);
  });

  it("displays the contact form", () => {
    cy.visit("/contact");

    cy.get('input[name="firstName"]').should("be.visible");
    cy.get('input[name="lastName"]').should("be.visible");
    cy.get('input[name="email"]').should("be.visible");
    cy.get('input[name="phone"]').should("be.visible");
    cy.get('textarea[name="message"]').should("be.visible");

    cy.contains("button", "Send Bryan a message")
      .should("be.visible");
  });

  it("denies administrator access to unauthenticated users", () => {
    cy.visit("/admin");

    cy.get("h1").should("have.text", "Access denied");

    cy.contains("Administrator access is required.")
      .should("be.visible");
  });

  it("supports registration, sign-in and sign-out", () => {
    const email = `portfolio.test.${Date.now()}@example.com`;
    const password = "PortfolioTest123!";

    cy.visit("/signup");

    cy.get('input[name="name"]').type("Portfolio Test User");
    cy.get('input[name="email"]').type(email);
    cy.get('input[name="password"]').type(password);

    cy.get('button[type="submit"]').click();

    cy.location("pathname").should("eq", "/signin");

    cy.get('input[name="email"]').type(email);
    cy.get('input[name="password"]').type(password);

    cy.get('button[type="submit"]').click();

    cy.location("pathname").should("eq", "/");

    cy.get("nav").contains("button", "Sign out")
      .should("be.visible");

    cy.get("nav").contains("a", "Admin")
      .should("not.exist");

    cy.visit("/admin");

    cy.get("h1").should("have.text", "Access denied");

    cy.get("nav").contains("button", "Sign out").click();

    cy.location("pathname").should("eq", "/signin");

    cy.window().then((win) => {
      expect(win.sessionStorage.getItem("jwt")).to.equal(null);
    });
  });

});