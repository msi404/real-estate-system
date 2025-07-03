import { InferInput, nonEmpty, object, pipe, string } from 'valibot'

export const CustomerInformationSchema = object({
	firstName: pipe(
		string('يجب ان تكون احرف وكلمات فقط'),
		nonEmpty('لا يجب ان يكون فارغ')
	),
	middleName: pipe(
		string('يجب ان تكون احرف وكلمات فقط'),
		nonEmpty('لا يجب ان يكون فارغ')
	)
})

export type CustomerInformationDto = InferInput<
	typeof CustomerInformationSchema
>
