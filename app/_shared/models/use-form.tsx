'use client'
import { createFormHook, createFormHookContexts } from '@tanstack/react-form'

import { Field } from '@/shared/kit/field'
import { NumberField } from '@/shared/kit/number-field'
import { PriceField } from '@/shared/kit/price-field'
import { SecureField } from '@/shared/kit/secure-field'
import { SelectField } from '@/shared/kit/select-field'
import { SubscribeButton } from '@/shared/kit/subscribe-button'

export const { fieldContext, formContext, useFieldContext, useFormContext } =
	createFormHookContexts()

export const { useAppForm, withForm } = createFormHook({
	fieldContext,
	formContext,
	formComponents: { SubscribeButton },
	fieldComponents: { Field, SecureField, NumberField, SelectField, PriceField }
})
