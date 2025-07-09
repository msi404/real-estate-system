/* eslint-disable @typescript-eslint/ban-ts-comment */
import type { Form, Return, Schema, Yield } from '@formity/react'

import type {
	BankInformationDto,
	CustomerAddressDto,
	CustomerIdentityDto,
	CustomerInformationDto,
	CustomerResidenceDto
} from '@/features/manage-reservations/models'
import {
	BankInformationForm,
	CustomerAddressForm,
	CustomerIdentityForm,
	CustomerInformationForm,
	CustomerResidenceForm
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
	Form<CustomerResidenceDto>,
	Yield<{
		next: [CustomerResidenceDto]
		back: []
	}>,
	Form<BankInformationDto>,
	Yield<{
		next: [BankInformationDto]
		back: []
	}>,
	Return<
		CustomerInformationDto &
			CustomerAddressDto &
			CustomerIdentityDto &
			CustomerResidenceDto &
			BankInformationDto
	>
]

export const schema: Schema<Values> = [
	{
		form: {
			values: () => ({
				firstName: ['', []],
				middleName: ['', []],
				thirdName: ['', []],
				fourthName: ['', []],
				surname: ['', []],
				materialStatus: ['', []],
				//@ts-expect-error
				gender: ['', []],
				jobTitle: ['', []],
				//@ts-expect-error
				ownershipPercentage: ['', []]
			}),
			render: ({ values, onNext }) => (
				<CustomerInformationForm
					key="information"
					defaultValues={values}
					onNext={onNext}
				/>
			)
		}
	},
	{
		yield: {
			next: ({
				firstName,
				middleName,
				thirdName,
				fourthName,
				surname,
				materialStatus,
				gender,
				jobTitle,
				ownershipPercentage
			}) => [
				{
					firstName,
					middleName,
					thirdName,
					fourthName,
					surname,
					materialStatus,
					gender,
					jobTitle,
					ownershipPercentage
				}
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
				<CustomerAddressForm
					key="address"
					defaultValues={values}
					onBack={onBack}
					onNext={onNext}
				/>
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
				<CustomerIdentityForm
					key="identity"
					defaultValues={values}
					onBack={onBack}
					onNext={onNext}
				/>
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
		form: {
			values: () => ({
				residenceNumber: ['', []],
				residenceAddress: ['', []],
				residenceFormNumber: ['', []]
			}),
			render: ({ values, onNext, onBack }) => (
				<CustomerResidenceForm
					key="residence"
					defaultValues={values}
					onBack={onBack}
					onNext={onNext}
				/>
			)
		}
	},
	{
		yield: {
			next: ({ residenceNumber, residenceFormNumber, residenceAddress }) => [
				{ residenceNumber, residenceFormNumber, residenceAddress }
			],
			back: () => []
		}
	},
	{
		form: {
			values: () => ({
				name: ['', []],
				accountNumber: ['', []],
				accountName: ['', []]
			}),
			render: ({ values, onNext, onBack }) => (
				<BankInformationForm
					key="bankInormation"
					defaultValues={values}
					onBack={onBack}
					onNext={onNext}
				/>
			)
		}
	},
	{
		yield: {
			next: ({ name, accountNumber, accountName }) => [
				{ name, accountNumber, accountName }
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
			surname,
			materialStatus,
			gender,
			jobTitle,
			ownershipPercentage,
			govId,
			zone,
			street,
			propertyNumber,
			familyNumber,
			identityNumber,
			residenceNumber,
			residenceFormNumber,
			residenceAddress,
			name,
			accountName,
			accountNumber
		}) => ({
			firstName,
			thirdName,
			middleName,
			fourthName,
			surname,
			materialStatus,
			gender,
			jobTitle,
			ownershipPercentage,
			govId,
			zone,
			street,
			propertyNumber,
			familyNumber,
			identityNumber,
			residenceNumber,
			residenceFormNumber,
			residenceAddress,
			name,
			accountName,
			accountNumber
		})
	}
]
