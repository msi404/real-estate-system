import { InferInput, nonEmpty, object, pipe, string } from 'valibot'

export const BankInformationSchema = object({
	name: pipe(
		string('يجب ان تكون احرف وكلمات فقط'),
		nonEmpty('لا يجب ان يكون فارغ')
	),
	accountNumber: pipe(
		string('يجب ان تكون احرف وكلمات فقط'),
		nonEmpty('لا يجب ان يكون فارغ')
	),
	accountName: pipe(
		string('يجب ان تكون احرف وكلمات فقط'),
		nonEmpty('لا يجب ان يكون فارغ')
	)
})

export type BankInformationDto = InferInput<typeof BankInformationSchema>
