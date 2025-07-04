import type { Form, Return, Schema, Yield } from '@formity/react'
import { Fragment } from 'react'

import type {
	CustomerAddressDto,
	CustomerIdentityDto,
	CustomerInformationDto
} from '@/features/manage-reservations/models'
import {
	CustomerAddressForm,
	CustomerIdentityForm,
	CustomerInformationForm
} from '@/features/manage-reservations/ui'

export type Values = [
	Form<CustomerInformationDto>,
	Yield<{
		next: [CustomerInformationDto]
		back: []
	}>,
	Form<CustomerAddressDto>,
	Yield<{
		next: [CustomerAddressDto]
		back: []
	}>,
	Form<CustomerIdentityDto>,
	Yield<{
		next: [CustomerIdentityDto]
		back: []
	}>,
	Return<CustomerInformationDto & CustomerAddressDto & CustomerIdentityDto>
]

export const schema: Schema<Values> = [
	{
		form: {
			values: () => ({
				firstName: ['', []],
				middleName: ['', []],
				thirdName: ['', []],
				fourthName: ['', []]
			}),
			render: ({ values, onNext }) => (
				<Fragment>
					<CustomerInformationForm defaultValues={values} onNext={onNext} />
				</Fragment>
			)
		}
	},
	{
		yield: {
			next: ({ firstName, middleName, thirdName, fourthName }) => [
				{ firstName, middleName, thirdName, fourthName }
			],
			back: () => []
		}
	},
	{
		form: {
			values: () => ({
				govId: ['', []],
				zone: ['', []],
				street: ['', []],
				propertyNumber: ['', []]
			}),
			render: ({ values, onNext, onBack }) => (
				<Fragment>
					<CustomerAddressForm
						defaultValues={values}
						onBack={onBack}
						onNext={onNext}
					/>
				</Fragment>
			)
		}
	},
	{
		yield: {
			next: ({ govId, zone, street, propertyNumber }) => [
				{ govId, zone, street, propertyNumber }
			],
			back: () => []
		}
	},
	{
		form: {
			values: () => ({
				familyNumber: ['', []],
				identityNumber: ['', []]
			}),
			render: ({ values, onNext, onBack }) => (
				<Fragment>
					<CustomerIdentityForm
						defaultValues={values}
						onBack={onBack}
						onNext={onNext}
					/>
				</Fragment>
			)
		}
	},
	{
		yield: {
			next: ({ familyNumber, identityNumber }) => [
				{ familyNumber, identityNumber }
			],
			back: () => []
		}
	},
	{
		return: ({
			firstName,
			middleName,
			thirdName,
			fourthName,
			govId,
			zone,
			street,
			propertyNumber,
			familyNumber,
			identityNumber
		}) => ({
			firstName,
			thirdName,
			middleName,
			fourthName,
			govId,
			zone,
			street,
			propertyNumber,
			familyNumber,
			identityNumber
		})
	}
]
