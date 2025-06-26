'use client'
import { createFormHook, createFormHookContexts } from '@tanstack/react-form'

import { SubscribeButton, TextField } from '@/app/_shared/kit'

export const { fieldContext, formContext, useFieldContext, useFormContext } =
	createFormHookContexts()

export const { useAppForm } = createFormHook({
	fieldContext,
	formContext,
	formComponents: { SubscribeButton },
	fieldComponents: { TextField }
})
