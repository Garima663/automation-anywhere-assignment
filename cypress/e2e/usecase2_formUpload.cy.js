import loginPage from '../pages/loginPage';
import automationPage from '../pages/automationPage';
import formBuilderPage from '../pages/formBuilderPage';

describe('Use Case 2 - Form with Upload Flow', () => {

    it('should create a form with textbox and file upload', () => {

        cy.visit('https://www.automationanywhere.com/products/enterprise/community-edition')

        loginPage.login(Cypress.env('username'), Cypress.env('password'))

        automationPage.navigateToForm()

        formBuilderPage.createForm("Automation Form", "Form upload flow")

        formBuilderPage.dragDropControl(formBuilderPage.elements.textboxControl())
        formBuilderPage.dragDropControl(formBuilderPage.elements.fileControl())

        formBuilderPage.verifyRightPanel()

        formBuilderPage.elements.textInputField().type("Sample Text")

        const filePath = "testUpload.pdf"
        formBuilderPage.elements.fileUploadField().attachFile(filePath)

        formBuilderPage.elements.saveBtn().click()

        cy.contains("Uploaded").should("be.visible")
    })
})
