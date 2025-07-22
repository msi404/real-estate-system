describe('The contracts page', () => {
	it('tests the overall page query and search', () => {
		cy.intercept('POST', '/api/auth').as('loginRequest')
		cy.intercept('GET', '/api/contracts?Skip=0&Take=10').as('ContractsQuery')
		cy.intercept('GET', 'api/contracts?ContractId=201&Skip=0&Take=10').as(
			'ContractsNumberQuery'
		)
		cy.intercept(
			'GET',
			'api/contracts?ContractId=&CustomerName=Ismail&Skip=0&Take=10'
		).as('ContractsCustomerNameQuery')
		cy.intercept(
			'GET',
			'/api/contracts?ContractId=&UnitName=A.Z1.B2-225&CustomerName=&Skip=0&Take=10'
		).as('ContractsUnitNameQuery')
		const username = 'admin@mail.com'
		const password = 'Admin123'
		cy.visit('/login')
		cy.get('[data-test="username"]').type(username)
		cy.get('[data-test="password"]').type(`${password}{enter}`)
		cy.url().should('include', '/')
		cy.wait('@loginRequest')
		cy.visit('/contracts')
		cy.url().should('include', '/contracts')
		cy.wait('@ContractsQuery').its('response.statusCode').should('eq', 200)
		cy.get('[data-test="contract-number"]').type('201')
		cy.get('[data-test="search-contracts"]').click()
		cy.wait('@ContractsNumberQuery')
			.its('response.statusCode')
			.should('eq', 200)
		cy.get('[data-test="clear-contracts"]').click()
		cy.get('[data-test="contract-customer-name"]').type('Ismail')
		cy.get('[data-test="search-contracts"]').click()
		cy.wait('@ContractsCustomerNameQuery')
			.its('response.statusCode')
			.should('eq', 200)
		cy.get('[data-test="clear-contracts"]').click()
		cy.get('[data-test="contract-unit-name"]').type('A.Z1.B2-225')
		cy.get('[data-test="search-contracts"]').click()
		cy.wait('@ContractsUnitNameQuery')
			.its('response.statusCode')
			.should('eq', 200)
		cy.get('[data-test="clear-contracts"]').click()
		cy.get('[data-test="refetch-contracts"]').click()
		cy.wait('@ContractsQuery')
	})
})
