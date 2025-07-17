/* eslint-disable @typescript-eslint/ban-ts-comment */
import type { Form, Return, Schema, Yield } from '@formity/react'

import type { FormityStatus } from '@/features/manage-reservations/models'
import type {
	BankInformationDto,
	CustomerAndAddressAndIdentityAndResidenceDto,
	CustomerInformationDto,
	PriceInformationAndPropertyDto
} from '@/features/manage-reservations/models'
import {
	BankInformationForm,
	CustomerAddressAndIdentityAndResidenceForm,
	CustomerInformationForm,
	PriceInformationAndPropertyForm,
	ReviewInformation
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
	Form<PriceInformationAndPropertyDto>,
	Yield<{
		next: [PriceInformationAndPropertyDto]
		back: []
	}>,
	Form<
		CustomerInformationDto &
			CustomerAndAddressAndIdentityAndResidenceDto &
			BankInformationDto
	>,
	Return<
		CustomerInformationDto &
			CustomerAndAddressAndIdentityAndResidenceDto &
			BankInformationDto
	>
]
export type Params = {
	status: FormityStatus
	onChangeStatus: (status: FormityStatus) => void
}

export const schema: Schema<Values, object, Params> = [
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
				ownershipPercentage: ['', []],
				phoneNumber: ['', []],
				//@ts-expect-error
				birthDate: ['', []]
			}),
			render: ({ values, params, onNext, getState }) => (
				<CustomerInformationForm
					getState={getState}
					status={params.status}
					onChangeStatus={params.onChangeStatus}
					id="information"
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
				ownershipPercentage,
				phoneNumber,
				birthDate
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
					ownershipPercentage,
					phoneNumber,
					birthDate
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
			render: ({ values, params, onNext, onBack, getState }) => (
				<CustomerAddressAndIdentityAndResidenceForm
					getState={getState}
					status={params.status}
					id="addressAndIdentityAndResidence"
					defaultValues={values}
					onChangeStatus={params.onChangeStatus}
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
			render: ({ values, params, onNext, onBack, getState }) => (
				<BankInformationForm
					getState={getState}
					status={params.status}
					onChangeStatus={params.onChangeStatus}
					id="bankInormation"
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
		form: {
			values: () => ({
				//@ts-expect-error
				newPricePerMeter: ['', []],
				//@ts-expect-error
				contractTotalAmount: ['', []],
				//@ts-expect-error
				managementAmount: ['', []],
				//@ts-expect-error
				downPayment: ['', []],
				additionalCostsNote: ['', []],
				downPaymentType: ['', []],
				//@ts-expect-error
				deliveryDuration: ['', []]
			}),
			render: ({ values, params, onNext, onBack, getState }) => (
				<PriceInformationAndPropertyForm
					getState={getState}
					status={params.status}
					onChangeStatus={params.onChangeStatus}
					id="priceInformationAndPropertyForm"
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
				newPricePerMeter,
				contractTotalAmount,
				managementAmount,
				downPayment,
				downPaymentType,
				deliveryDuration,
				additionalCostsNote
			}) => [
				{
					newPricePerMeter,
					contractTotalAmount,
					managementAmount,
					downPayment,
					downPaymentType,
					deliveryDuration,
					additionalCostsNote
				}
			],
			back: () => []
		}
	},
	{
		form: {
			values: ({
				firstName,
				middleName,
				thirdName,
				fourthName,
				surname,
				materialStatus,
				gender,
				jobTitle,
				ownershipPercentage,
				phoneNumber,
				birthDate,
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
				accountNumber,
				newPricePerMeter,
				downPayment,
				downPaymentType,
				deliveryDuration,
				additionalCostsNote,
				contractTotalAmount
			}) => ({
				firstName: [firstName, [firstName]],
				middleName: [middleName, [middleName]],
				thirdName: [thirdName, [thirdName]],
				fourthName: [fourthName, [fourthName]],
				surname: [surname, [surname]],
				materialStatus: [materialStatus, [materialStatus]],
				gender: [gender, [gender]],
				jobTitle: [jobTitle, [jobTitle]],
				ownershipPercentage: [ownershipPercentage, [ownershipPercentage]],
				phoneNumber: [phoneNumber, [phoneNumber]],
				birthDate: [birthDate, [new Date(birthDate).getDate()]],
				govId: [govId, [govId]],
				zone: [zone, [zone]],
				street: [street, [street]],
				propertyNumber: [propertyNumber, [propertyNumber]],
				familyNumber: [familyNumber, [familyNumber]],
				identityNumber: [identityNumber, [jobTitle]],
				residenceNumber: [residenceNumber, [residenceAddress]],
				residenceFormNumber: [residenceFormNumber, [residenceFormNumber]],
				residenceAddress: [residenceAddress, [residenceAddress]],
				name: [name, [name]],
				accountName: [accountName, [accountName]],
				accountNumber: [accountNumber, [accountNumber]],
				newPricePerMeter: [newPricePerMeter, [newPricePerMeter]],
				downPayment: [downPayment, [downPayment]],
				downPaymentType: [downPaymentType, [downPaymentType]],
				deliveryDuration: [deliveryDuration, [deliveryDuration]],
				additionalCostsNote: [additionalCostsNote, [additionalCostsNote]],
				contractTotalAmount: [contractTotalAmount, [contractTotalAmount]]
			}),
			render: ({ values, params, onNext, onBack, getState }) => (
				<ReviewInformation
					getState={getState}
					status={params.status}
					onChangeStatus={params.onChangeStatus}
					id="reviewInformation"
					defaultValues={values}
					onBack={onBack}
					onNext={onNext}
				/>
			)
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
			phoneNumber,
			birthDate,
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
			accountNumber,
			newPricePerMeter,
			downPayment,
			downPaymentType,
			deliveryDuration,
			additionalCostsNote,
			contractTotalAmount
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
			phoneNumber,
			birthDate,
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
			accountNumber,
			newPricePerMeter,
			downPayment,
			downPaymentType,
			deliveryDuration,
			additionalCostsNote,
			contractTotalAmount
		})
	}
]
