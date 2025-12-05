class AutomationPage {
    elements = {
        automationMenu: () => cy.contains('span', 'Automation'),
        createDropdown: () => cy.contains('button', 'Create'),
        taskbotOption: () => cy.contains('span', 'Task Bot'),
        formOption: () => cy.contains('span', 'Form')
    }

    navigateToTaskBot() {
        this.elements.automationMenu().click()
        this.elements.createDropdown().click()
        this.elements.taskbotOption().click()
    }

    navigateToForm() {
        this.elements.automationMenu().click()
        this.elements.createDropdown().click()
        this.elements.formOption().click()
    }
}

module.exports = new AutomationPage();
