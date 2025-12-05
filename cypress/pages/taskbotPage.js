class TaskBotPage {
    elements = {
        nameInput: () => cy.get('input[name="taskName"]'),
        descriptionInput: () => cy.get('textarea[name="description"]'),
        createBtn: () => cy.contains('button', 'Create'),
        actionSearch: () => cy.get('input[placeholder="Search actions"]'),
        messageBoxAction: () => cy.contains('span', 'Message Box'),
        rightPanel: () => cy.get('.properties-panel'),
        saveBtn: () => cy.contains('button', 'Save')
    }

    createTask(name, description) {
        this.elements.nameInput().should('be.visible').type(name)
        this.elements.descriptionInput().type(description)
        this.elements.createBtn().click()
    }

    addMessageBox() {
        this.elements.actionSearch().type('Message Box')
        this.elements.messageBoxAction().dblclick()
    }

    verifyRightPanel() {
        this.elements.rightPanel().should('be.visible')
        this.elements.rightPanel().find('input').should('have.length.at.least', 1)
    }

    saveConfiguration() {
        this.elements.saveBtn().click()
    }
}

module.exports = new TaskBotPage();
