import { InferInput, nonEmpty, object, pipe, string } from 'valibot'

export const PermissionSchema = object({
	userDefinedName: pipe(
		string('يجب ان تكون احرف وكلمات فقط'),
		nonEmpty('لا يجب ان يكون فارغ')
	)
})

export type PermissionDto = InferInput<typeof PermissionSchema>
