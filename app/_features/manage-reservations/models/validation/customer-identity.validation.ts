import { InferInput, nonEmpty, object, pipe, string } from 'valibot'

export const CustomerIdentitySchema = object({
	familyNumber: pipe(
		string('يجب ان تكون احرف وكلمات فقط'),
		nonEmpty('لا يجب ان يكون فارغ')
	),
	identityNumber: pipe(
		string('يجب ان تكون احرف وكلمات فقط'),
		nonEmpty('لا يجب ان يكون فارغ')
	)
})

export type CustomerIdentityDto = InferInput<typeof CustomerIdentitySchema>
