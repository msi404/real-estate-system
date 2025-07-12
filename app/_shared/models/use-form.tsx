'use client'
import { createFormHook, createFormHookContexts } from '@tanstack/react-form'

import { CurrencyField } from '@/app/_shared/kit/currency-field'
import { TextField } from '@/app/_shared/kit/text-field'
import { BackButton } from '@/shared/kit/back-button'
import { ComboboxField } from '@/shared/kit/combobox-field'
import { DatePickerField } from '@/shared/kit/date-picker-field'
import { NextButton } from '@/shared/kit/next-button'
import { NumberField } from '@/shared/kit/number-field'
import { PercentageField } from '@/shared/kit/percentage-field'
import { PhoneField } from '@/shared/kit/phone-field'
import { SecureField } from '@/shared/kit/secure-field'
import { SelectField } from '@/shared/kit/select-field'
import { SubscribeButton } from '@/shared/kit/subscribe-button'
import { SwitchField } from '@/shared/kit/switch-field'

export const { fieldContext, formContext, useFieldContext, useFormContext } =
	createFormHookContexts()

export const { useAppForm, withForm } = createFormHook({
	fieldContext,
	formContext,
	formComponents: { SubscribeButton, BackButton, NextButton },
	fieldComponents: {
		TextField,
		SecureField,
		NumberField,
		SelectField,
		CurrencyField,
		SwitchField,
		PhoneField,
		DatePickerField,
		PercentageField,
		ComboboxField
	}
})
