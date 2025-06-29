'use client'
import { createFormHook, createFormHookContexts } from '@tanstack/react-form'

import { Field, SecureField, SubscribeButton } from '@/shared/kit'

export const { fieldContext, formContext, useFieldContext, useFormContext } =
	createFormHookContexts()

export const { useAppForm } = createFormHook({
	fieldContext,
	formContext,
	formComponents: { SubscribeButton },
	fieldComponents: { Field, SecureField }
})
