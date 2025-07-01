'use client'
import type { Dispatch, FC, SetStateAction } from 'react'

import type { GetApiContractsApiArg } from '@/shared/api'
import { RefetchButton } from '@/shared/kit'
import { Button, Card, CardContent, Input, Label } from '@/shared/ui'

export const Filter: FC<{
	refetchFn: VoidFunction
	resetFilters: VoidFunction
	applyFilters: VoidFunction
	setFormFilter: Dispatch<SetStateAction<GetApiContractsApiArg>>
	formFilter: GetApiContractsApiArg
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
						<div className="">العقد</div>
						<Input
							type="number"
							onChange={(e) =>
								setFormFilter((prev) => ({
									...prev,
									contractId:
										e.target.value === '' ? undefined : Number(e.target.value)
								}))
							}
							placeholder="رقم العقد"
							value={formFilter.contractId ?? ''}
						/>
					</Label>
					<Label>
						<div className="">الاسم</div>
						<Input
							onChange={(e) =>
								setFormFilter((prev) => ({
									...prev,
									customerName: e.target.value
								}))
							}
							placeholder="اسم الزبون"
							value={formFilter.customerName ?? ''}
						/>
					</Label>
					<Label>
						<div>الوحدة</div>
						<Input
							onChange={(e) =>
								setFormFilter((prev) => ({
									...prev,
									unitName: e.target.value
								}))
							}
							placeholder="اسم الوحدة"
							value={formFilter.unitName ?? ''}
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
