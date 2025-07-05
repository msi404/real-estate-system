/* eslint-disable @typescript-eslint/ban-ts-comment */
import type { Form, Return, Schema, Yield } from '@formity/react'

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
				residenceNumber: ['', []],
				residenceAddress: ['', []],
				residenceFormNumber: ['', []]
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
			next: ({ residenceNumber, residenceFormNumber, residenceAddress }) => [
				{ residenceNumber, residenceFormNumber, residenceAddress }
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
			residenceNumber,
			residenceFormNumber,
			residenceAddress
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
			residenceNumber,
			residenceFormNumber,
			residenceAddress
		})
	}
]
