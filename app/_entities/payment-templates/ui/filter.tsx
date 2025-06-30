'use client'
import type { Dispatch, FC, SetStateAction } from 'react'

import type { GetApiPaymenttemplateApiArg } from '@/shared/api'
import { Button, Card, CardContent, Input, Label } from '@/shared/ui'

export const Filter: FC<{
	resetFilters: VoidFunction
	applyFilters: VoidFunction
	setFormFilter: Dispatch<SetStateAction<GetApiPaymenttemplateApiArg>>
	formFilter: GetApiPaymenttemplateApiArg
	hasFormFilterValues: boolean
	hasGlobalFilterValues: boolean
}> = ({
	resetFilters,
	applyFilters,
	setFormFilter,
	formFilter,
	hasFormFilterValues,
	hasGlobalFilterValues
}) => {
	return (
		<Card className="w-full max-w-full md:max-w-8xl mx-auto overflow-hidden">
			<CardContent className="p-2 overflow-x-auto flex justify-between">
				<div className="flex gap-8">
					<Label>
						<div className="">الاسم</div>
						<Input
							onChange={(e) =>
								setFormFilter((prev) => ({
									...prev,
									name: e.target.value
								}))
							}
							placeholder="اسم النموذج"
							value={formFilter.name ?? ''}
						/>
					</Label>
				</div>
				<div className="space-x-3">
					<Button disabled={!hasFormFilterValues} onClick={applyFilters}>
						بحث
					</Button>
					<Button
						disabled={!hasGlobalFilterValues}
						variant="outline"
						onClick={resetFilters}
					>
						الغاء
					</Button>
				</div>
			</CardContent>
		</Card>
	)
}
