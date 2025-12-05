
class FormBuilderPage {
    elements = {
        nameInput: () => cy.get('input[name="formName"]'),
        descInput: () => cy.get('textarea[name="description"]'),
        createBtn: () => cy.contains('button', 'Create'),
        textboxControl: () => cy.contains('span', 'Textbox'),
        fileControl: () => cy.contains('span', 'Select File'),
        canvas: () => cy.get('.canvas-area'),
        rightPanel: () => cy.get('.properties-panel'),
        textInputField: () => cy.get('input[type="text"]'),
        fileUploadField: () => cy.get('input[type="file"]'),
        saveBtn: () => cy.contains('button', 'Save')
    }

    createForm(name, description) {
        this.elements.nameInput().type(name)
        this.elements.descInput().type(description)
        this.elements.createBtn().click()
    }

    dragDropControl(control, position = { x: 200, y: 300 }) {
        control.trigger("mousedown")
        this.elements.canvas().trigger("mousemove", position)
        control.trigger("mouseup")
    }

    verifyRightPanel() {
        this.elements.rightPanel().should("be.visible")
    }
}

module.exports = new FormBuilderPage();
