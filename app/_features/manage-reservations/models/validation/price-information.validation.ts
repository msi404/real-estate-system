import {
	InferInput,
	minValue,
	number,
	object,
	optional,
	pipe,
	string
} from 'valibot'

export const PriceInformationSchema = object({
	newPricePerMeter: pipe(
		number('يجب ان يكون ارقام فقط'),
		minValue(1, 'يجب ان تكون على الاقل 1%')
	),
	contractTotalAmount: pipe(
		number('يجب ان يكون ارقام فقط'),
		minValue(1, 'يجب ان تكون على الاقل 1%')
	),
	managementAmount: pipe(
		number('يجب ان يكون ارقام فقط'),
		minValue(1, 'يجب ان تكون على الاقل 1%')
	),
	downPayment: pipe(
		number('يجب ان يكون ارقام فقط'),
		minValue(1, 'يجب ان تكون على الاقل 1%')
	),
	additionalCostsNote: optional(string('يجب ان تكون احرف وكلمات فقط')),
	downPaymentType: pipe(string('يجب ان تكون احرف وكلمات فقط')),
	deliveryDuration: optional(
		pipe(
			number('يجب ان يكون ارقام فقط'),
			minValue(1, 'يجب ان تكون على الاقل 1%')
		)
	)
})

export type PriceInformationDto = InferInput<typeof PriceInformationSchema>
