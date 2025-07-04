import type { Form, Return, Schema } from '@formity/react'
import { Fragment } from 'react'

import type { CustomerInformationDto } from '@/features/manage-reservations/models'
import { CustomerInformationForm } from '@/features/manage-reservations/ui'
import { BackButton, NextButton } from '@/shared/kit'
import { Button, DialogClose, DialogFooter } from '@/shared/ui'
export type Values = [
	Form<CustomerInformationDto>,
	Form<CustomerInformationDto>,
	Form<CustomerInformationDto>,
	Return<
		CustomerInformationDto & CustomerInformationDto & CustomerInformationDto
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
				gender: [0, []]
			}),
			render: ({ values, onNext }) => (
				<Fragment>
					<CustomerInformationForm defaultValues={values} onNext={onNext} />
					<DialogFooter className="mt-6">
						<DialogClose asChild>
							<Button variant="outline">الغاء</Button>
						</DialogClose>
						<NextButton>التالي</NextButton>
					</DialogFooter>
				</Fragment>
			)
		}
	},
	{
		form: {
			values: () => ({
				firstName: ['', []],
				middleName: ['', []],
				thirdName: ['', []],
				fourthName: ['', []],
				gender: [0, []]
			}),
			render: ({ values, onNext, onBack }) => (
				<Fragment>
					<CustomerInformationForm defaultValues={values} onNext={onNext} />
					<DialogFooter className="mt-6">
						<BackButton onBack={onBack}>رجوع</BackButton>
						<NextButton>التالي</NextButton>
					</DialogFooter>
				</Fragment>
			)
		}
	},
	{
		form: {
			values: () => ({
				firstName: ['', []],
				middleName: ['', []],
				thirdName: ['', []],
				fourthName: ['', []],
				gender: [0, []]
			}),
			render: ({ values, onNext, onBack }) => (
				<Fragment>
					<CustomerInformationForm defaultValues={values} onNext={onNext} />
					<DialogFooter>
						<BackButton onBack={onBack}>رجوع</BackButton>
						<NextButton>انشاء</NextButton>
					</DialogFooter>
				</Fragment>
			)
		}
	},
	{
		return: ({ firstName, middleName, thirdName, fourthName, gender }) => ({
			firstName,
			thirdName,
			middleName,
			fourthName,
			gender
		})
	}
]
