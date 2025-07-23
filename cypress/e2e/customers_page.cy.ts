describe('The customers page', () => {
	it('tests the overall page query and search', () => {
		cy.intercept('POST', '/api/auth').as('loginRequest')
		cy.intercept('GET', '/api/customers?Skip=0&Take=10').as('CustomersQuery')
		cy.intercept(
			'GET',
			'api/customers?CustomerName=%D8%B9%D9%84%D9%8A+%D8%A8%D8%A7%D8%B3%D9%84+%D8%B9%D9%84%D8%A7%D9%88%D9%8A+%D8%AB%D8%A7%D8%A8%D8%AA&Skip=0&Take=10'
		).as('CustomerNameQuery')
		cy.intercept(
			'GET',
			'api/customers?PhoneNumber=07800001199&CustomerName=&Skip=0&Take=10'
		).as('PhoneNumberQuery')
		const username = 'admin@mail.com'
		const password = 'Admin123'
		cy.visit('/login')
		cy.get('[data-test="username"]').type(username)
		cy.get('[data-test="password"]').type(`${password}{enter}`)
		cy.url().should('include', '/')
		cy.wait('@loginRequest')
		cy.visit('/customers')
		cy.url().should('include', '/customers')
		cy.wait('@CustomersQuery').its('response.statusCode').should('eq', 200)
		cy.get('[data-test="customer-name"]').type('علي باسل علاوي ثابت')
		cy.get('[data-test="search-customers"]').click()
		cy.wait('@CustomerNameQuery').its('response.statusCode').should('eq', 200)
		cy.get('[data-test="clear-search"]').click()
		cy.get('[data-test="customer-phone"]').type('07800001199')
		cy.get('[data-test="search-customers"]').click()
		cy.wait('@PhoneNumberQuery').its('response.statusCode').should('eq', 200)
		cy.get('[data-test="clear-search"]').click()
		cy.get('[data-test="refetch-customers"]').click()
		cy.wait('@CustomersQuery')
	})
})
