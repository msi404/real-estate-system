'use client'
import { createFormHook, createFormHookContexts } from '@tanstack/react-form'

import { BackButton } from '@/shared/kit/back-button'
import { Field } from '@/shared/kit/field'
import { NextButton } from '@/shared/kit/next-button'
import { NumberField } from '@/shared/kit/number-field'
import { PriceField } from '@/shared/kit/price-field'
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
		Field,
		SecureField,
		NumberField,
		SelectField,
		PriceField,
		SwitchField
	}
})
