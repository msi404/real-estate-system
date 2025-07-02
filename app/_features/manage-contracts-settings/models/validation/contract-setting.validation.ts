import {
	enum_,
	InferInput,
	maxValue,
	minValue,
	nonEmpty,
	number,
	object,
	pipe,
	string
} from 'valibot'

const paymentTypes = {
	Installments: 2,
	Gift: 5,
	Variable: 6
}

export const ContractSettingSchema = object({
	name: pipe(
		string('يجب ان تكون احرف وكلمات فقط'),
		nonEmpty('لا يجب ان يكون فارغ')
	),
	paymentType: pipe(enum_(paymentTypes, 'يجب ان يكون احد القيم التالية')),
	downPayment: pipe(
		number('يجب ان يكون ارقام فقط'),
		minValue(1, 'يجب ان تكون على الاقل 1%')
	),
	downPaymentType: pipe(
		string('يجب ان تكون احرف وكلمات فقط'),
		nonEmpty('لا يجب ان يكون فارغ')
	),
	pricePerMeter: pipe(number('يجب ان يكون ارقام فقط')),
	managementAmount: pipe(
		number('يجب ان يكون ارقام فقط'),
		minValue(1, 'يجب ان تكون على الاقل 1%'),
		maxValue(100, 'لا يجب ان تكون اكثر من 100%')
	)
})

export type ContractSettingDto = InferInput<typeof ContractSettingSchema>
