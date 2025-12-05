describe('Use Case 3 - Learning Instance API Automation', () => {

    it('should create and validate learning instance', () => {

        cy.request({
            method: 'POST',
            url: '/api/login',
            body: {
                username: Cypress.env('username'),
                password: Cypress.env('password')
            }
        }).then(res => {
            expect(res.status).to.eq(200)
            const token = res.body.token

            cy.request({
                method: 'POST',
                url: '/api/learning-instance',
                headers: { Authorization: `Bearer ${token}` },
                body: {
                    name: "My Learning Instance",
                    type: "AI"
                }
            }).then(res2 => {
                expect(res2.status).to.eq(201)
                expect(res2.body).to.have.property("id")
                expect(res2.body.name).to.eq("My Learning Instance")
                expect(res2.body.status).to.eq("created")
            })
        })
    })
})
