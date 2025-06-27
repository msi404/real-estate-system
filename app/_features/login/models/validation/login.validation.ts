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
	username: pipe(string(), nonEmpty(), email()),
	password: pipe(string(), nonEmpty(), minLength(6), maxLength(16)),
	customerPhoneNumber: string()
})

export type LoginDto = InferInput<typeof LoginSchema>
