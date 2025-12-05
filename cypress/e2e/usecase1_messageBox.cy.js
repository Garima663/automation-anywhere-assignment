import loginPage from '../pages/loginPage';
import automationPage from '../pages/automationPage';
import taskbotPage from '../pages/taskbotPage';

describe('Use Case 1 - Create Message Box Task', () => {

    it('should create a message box task successfully', () => {
        cy.visit('https://www.automationanywhere.com/products/enterprise/community-edition')

        loginPage.login(Cypress.env('username'), Cypress.env('password'))

        automationPage.navigateToTaskBot()

        taskbotPage.createTask("Test Message Box Task", "Automation assignment")

        taskbotPage.addMessageBox()

        taskbotPage.verifyRightPanel()

        taskbotPage.saveConfiguration()

        cy.contains("Successfully saved").should("be.visible")
    })
})
