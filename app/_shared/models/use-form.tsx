'use client'
import { createFormHook, createFormHookContexts } from '@tanstack/react-form'

import { Field } from '@/shared/kit/field'
import { SecureField } from '@/shared/kit/secure-field'
import { SubscribeButton } from '@/shared/kit/subscribe-button'

export const { fieldContext, formContext, useFieldContext, useFormContext } =
	createFormHookContexts()

export const { useAppForm } = createFormHook({
	fieldContext,
	formContext,
	formComponents: { SubscribeButton },
	fieldComponents: { Field, SecureField }
})
