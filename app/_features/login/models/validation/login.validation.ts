import {
	email,
	InferInput,
	maxLength,
	minLength,
	nonEmpty,
	object,
	pipe,
	string
} from 'valibot'

export const LoginSchema = object({
	username: pipe(
		string('يجب ان تكون احرف وكلمات فقط'),
		nonEmpty('لا يجب ان يكون فارغ'),
		email('يجب ان يكون بصيغة بريد الكتروني')
	),
	password: pipe(
		string(),
		nonEmpty('لا يجب ان يكون فارغ'),
		minLength(6, 'يجب ان تكون كلمة المرور اقل من 6'),
		maxLength(16, 'لا يجب ان تكون كلمة المرور اطول من 16')
	),
	customerPhoneNumber: string()
})

export type LoginDto = InferInput<typeof LoginSchema>
