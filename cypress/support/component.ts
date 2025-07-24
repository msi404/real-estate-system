// eslint-disable-next-line no-relative-import-paths/no-relative-import-paths
import './commands'

import { mount } from 'cypress/react'
declare global {
	// eslint-disable-next-line @typescript-eslint/no-namespace
	namespace Cypress {
		interface Chainable {
			mount: typeof mount
		}
	}
}

Cypress.Commands.add('mount', mount)
