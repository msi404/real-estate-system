'use client'
import type { Dispatch, FC, SetStateAction } from 'react'

import type { GetApiUserApiArg } from '@/shared/api'
import { RefetchButton } from '@/shared/kit'
import { Button, Card, CardContent, Input, Label } from '@/shared/ui'

export const Filter: FC<{
	refetchFn: VoidFunction
	resetFilters: VoidFunction
	applyFilters: VoidFunction
	setFormFilter: Dispatch<SetStateAction<GetApiUserApiArg>>
	formFilter: GetApiUserApiArg
	isFetching: boolean
	hasFormFilterValues: boolean
	hasGlobalFilterValues: boolean
}> = ({
	refetchFn,
	resetFilters,
	applyFilters,
	setFormFilter,
	formFilter,
	isFetching,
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
							placeholder="اسم المستخدم"
							value={formFilter.name ?? ''}
						/>
					</Label>
					<Label>
						<div>البريد</div>
						<Input
							onChange={(e) =>
								setFormFilter((prev) => ({
									...prev,
									email: e.target.value
								}))
							}
							placeholder="البريد الالكتروني"
							value={formFilter.email ?? ''}
						/>
					</Label>
				</div>
				<div className="space-x-3 flex justify-center items-center">
					<RefetchButton isFetching={isFetching} refetch={refetchFn} />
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
