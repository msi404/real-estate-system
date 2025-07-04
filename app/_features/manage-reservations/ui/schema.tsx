import type { Form, Return, Schema } from '@formity/react'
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
	Form<CustomerAddressDto>,
	Form<CustomerIdentityDto>,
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
					{/* <DialogFooter className="mt-6">
						<DialogClose asChild>
							<Button variant="outline">الغاء</Button>
						</DialogClose>
						<NextButton>التالي</NextButton>
					</DialogFooter> */}
				</Fragment>
			)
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
					{/* <DialogFooter className="mt-6">
						<BackButton onBack={onBack}>رجوع</BackButton>
						<NextButton>التالي</NextButton>
					</DialogFooter> */}
				</Fragment>
			)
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
					{/* <DialogFooter className="mt-6">
						<BackButton onBack={onBack}>رجوع</BackButton>
						<NextButton>التالي</NextButton>
					</DialogFooter> */}
				</Fragment>
			)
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
