import { InferInput, nonEmpty, object, pipe, string } from 'valibot'

export const CustomerResidenceSchema = object({
	residenceNumber: pipe(
		string('يجب ان تكون احرف وكلمات فقط'),
		nonEmpty('لا يجب ان يكون فارغ')
	),
	residenceFormNumber: pipe(
		string('يجب ان تكون احرف وكلمات فقط'),
		nonEmpty('لا يجب ان يكون فارغ')
	),
	residenceAddress: pipe(
		string('يجب ان تكون احرف وكلمات فقط'),
		nonEmpty('لا يجب ان يكون فارغ')
	)
})

export type CustomerResidenceDto = InferInput<typeof CustomerResidenceSchema>
