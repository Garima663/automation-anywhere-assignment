class LoginPage {
    elements = {
        username: () => cy.get('#login-username'),
        password: () => cy.get('#login-password'),
        loginBtn: () => cy.contains('button', 'Log in')
    }

    login(username, password) {
        this.elements.username().should('be.visible').type(username)
        this.elements.password().should('be.visible').type(password)
        this.elements.loginBtn().click()
    }
}

module.exports = new LoginPage();
