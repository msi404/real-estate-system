/* eslint-disable @typescript-eslint/ban-ts-comment */
import type { Form, Return, Schema, Yield } from '@formity/react'

import type {
	BankInformationDto,
	CustomerAndAddressAndIdentityAndResidenceDto,
	CustomerInformationDto
} from '@/features/manage-reservations/models'
import {
	BankInformationForm,
	CustomerAddressAndIdentityAndResidenceForm,
	CustomerInformationForm
} from '@/features/manage-reservations/ui'

export type Values = [
	Form<CustomerInformationDto>,
	Yield<{
		next: [CustomerInformationDto]
		back: []
	}>,
	Form<CustomerAndAddressAndIdentityAndResidenceDto>,
	Yield<{
		next: [CustomerAndAddressAndIdentityAndResidenceDto]
		back: []
	}>,
	Form<BankInformationDto>,
	Yield<{
		next: [BankInformationDto]
		back: []
	}>,
	Return<
		CustomerInformationDto &
			CustomerAndAddressAndIdentityAndResidenceDto &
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
				propertyNumber: ['', []],
				familyNumber: ['', []],
				identityNumber: ['', []],
				residenceNumber: ['', []],
				residenceFormNumber: ['', []],
				residenceAddress: ['', []]
			}),
			render: ({ values, onNext, onBack }) => (
				<CustomerAddressAndIdentityAndResidenceForm
					key="addressAndIdentityAndResidence"
					defaultValues={values}
					onBack={onBack}
					onNext={onNext}
				/>
			)
		}
	},
	{
		yield: {
			next: ({
				govId,
				zone,
				street,
				propertyNumber,
				familyNumber,
				identityNumber,
				residenceNumber,
				residenceFormNumber,
				residenceAddress
			}) => [
				{
					govId,
					zone,
					street,
					propertyNumber,
					familyNumber,
					identityNumber,
					residenceNumber,
					residenceFormNumber,
					residenceAddress
				}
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
