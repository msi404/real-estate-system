import {
	email,
	enum_,
	InferInput,
	maxLength,
	minLength,
	nonEmpty,
	object,
	pipe,
	string
} from 'valibot'

const UserRole = {
	Admin: 0,
	User: 1
}

export const UserSchema = object({
	firstName: pipe(
		string('يجب ان تكون احرف وكلمات فقط'),
		nonEmpty('لا يجب ان يكون فارغ')
	),
	middleName: pipe(
		string('يجب ان تكون احرف وكلمات فقط'),
		nonEmpty('لا يجب ان يكون فارغ')
	),
	lastName: pipe(
		string('يجب ان تكون احرف وكلمات فقط'),
		nonEmpty('لا يجب ان يكون فارغ')
	),
	email: pipe(
		string('يجب ان تكون احرف وكلمات فقط'),
		email('يجب ان يكون بصيغة بريد الكتروني'),
		nonEmpty('لا يجب ان يكون فارغ')
	),
	phoneNumber: pipe(
		string('يجب ادخال رقم الهاتف بشكل صحيح'),
		maxLength(11, 'يجب ادخال رقم هاتف صحيح'),
		minLength(11, 'يجب ادخال رقم هاتف صحيح'),
		nonEmpty('لا يجب ان يكون فارغ')
	),
	password: pipe(
		string('يجب ان تكون احرف وكلمات فقط'),
		nonEmpty('لا يجب ان يكون فارغ')
	),
	role: pipe(enum_(UserRole, 'يجب ان يكون احد القيم التالية'))
})

export const UpdateUserSchema = object({
	firstName: pipe(
		string('يجب ان تكون احرف وكلمات فقط'),
		nonEmpty('لا يجب ان يكون فارغ')
	),
	middleName: pipe(
		string('يجب ان تكون احرف وكلمات فقط'),
		nonEmpty('لا يجب ان يكون فارغ')
	),
	lastName: pipe(
		string('يجب ان تكون احرف وكلمات فقط'),
		nonEmpty('لا يجب ان يكون فارغ')
	),
	phoneNumber: pipe(
		string('يجب ادخال رقم الهاتف بشكل صحيح'),
		maxLength(11, 'يجب ادخال رقم هاتف صحيح'),
		minLength(11, 'يجب ادخال رقم هاتف صحيح'),
		nonEmpty('لا يجب ان يكون فارغ')
	),
	password: pipe(
		string('يجب ان تكون احرف وكلمات فقط'),
		nonEmpty('لا يجب ان يكون فارغ')
	)
})

export type UserDto = InferInput<typeof UserSchema>
