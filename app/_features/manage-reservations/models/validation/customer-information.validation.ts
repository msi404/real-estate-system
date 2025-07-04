import { enum_, InferInput, nonEmpty, object, pipe, string } from 'valibot'

const genderTypes = {
	Male: 1,
	Female: 2
}

export const CustomerInformationSchema = object({
	firstName: pipe(
		string('يجب ان تكون احرف وكلمات فقط'),
		nonEmpty('لا يجب ان يكون فارغ')
	),
	middleName: pipe(
		string('يجب ان تكون احرف وكلمات فقط'),
		nonEmpty('لا يجب ان يكون فارغ')
	),
	thirdName: pipe(
		string('يجب ان تكون احرف وكلمات فقط'),
		nonEmpty('لا يجب ان يكون فارغ')
	),
	fourthName: pipe(
		string('يجب ان تكون احرف وكلمات فقط'),
		nonEmpty('لا يجب ان يكون فارغ')
	)
})

export type CustomerInformationDto = InferInput<
	typeof CustomerInformationSchema
>
