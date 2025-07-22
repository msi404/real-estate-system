describe('The units page', () => {
	it('tests the overall page query and search', () => {
		cy.intercept('POST', '/api/auth').as('loginRequest')
		cy.intercept('GET', '/api/units?Skip=0&Take=10').as('UnitsQuery')
		cy.intercept('GET', 'api/units?Name=testunit&Skip=0&Take=10').as(
			'UnitsNameQuery'
		)
		const username = 'admin@mail.com'
		const password = 'Admin123'
		cy.visit('/login')
		cy.get('[data-test="username"]').type(username)
		cy.get('[data-test="password"]').type(`${password}{enter}`)
		cy.url().should('include', '/')
		cy.wait('@loginRequest')
		cy.visit('/units')
		cy.url().should('include', '/units')
		cy.wait('@UnitsQuery').its('response.statusCode').should('eq', 200)
		cy.get('[data-test="units-name"]').type('testunit')
		cy.get('[data-test="search-units"]').click()
		cy.wait('@UnitsNameQuery').its('response.statusCode').should('eq', 200)
		cy.get('[data-test="clear-units"]').click()
		cy.get('[data-test="refetch-units"]').click()
		cy.wait('@UnitsQuery')
	})
})
