import {
	date,
	enum_,
	InferInput,
	maxLength,
	maxValue,
	minLength,
	minValue,
	nonEmpty,
	number,
	object,
	pipe,
	string
} from 'valibot'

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
	),
	surname: pipe(
		string('يجب ان تكون احرف وكلمات فقط'),
		nonEmpty('لا يجب ان يكون فارغ')
	),
	birthDate: pipe(date('يجب اختيار تاريخ')),
	gender: pipe(enum_(genderTypes, 'يجب ان يكون احد القيم التالية')),
	materialStatus: pipe(
		string('يجب ان تكون احرف وكلمات فقط'),
		nonEmpty('لا يجب ان يكون فارغ')
	),
	jobTitle: pipe(
		string('يجب ان تكون احرف وكلمات فقط'),
		nonEmpty('لا يجب ان يكون فارغ')
	),
	ownershipPercentage: pipe(
		number('يجب ان يكون ارقام فقط'),
		maxValue(100, 'لا يجب ان تكون اكبر من 100%'),
		minValue(1, 'يجب ان تكون على الاقل 1%')
	),
	phoneNumber: pipe(
		string('يجب ان تكون احرف وكلمات فقط'),
		maxLength(11, 'يجب ادخال رقم هاتف صحيح'),
		minLength(11, 'يجب ادخال رقم هاتف صحيح'),
		nonEmpty('لا يجب ان يكون فارغ')
	)
})

export type CustomerInformationDto = InferInput<
	typeof CustomerInformationSchema
>
