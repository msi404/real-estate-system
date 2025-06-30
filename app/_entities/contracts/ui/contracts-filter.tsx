'use client'
import type { Dispatch, FC, SetStateAction } from 'react'

import type { GetApiContractsApiArg } from '@/shared/api'
import { Button, Card, CardContent, Input, Label } from '@/shared/ui'

export const ContractsFilter: FC<{
	resetFilters: VoidFunction
	applyFilters: VoidFunction
	setFormFilter: Dispatch<SetStateAction<GetApiContractsApiArg>>
	formFilter: GetApiContractsApiArg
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
		<Card className="w-full max-w-full md:max-w-6xl mx-auto overflow-hidden shadow-md">
			<CardContent className="p-2 overflow-x-auto flex justify-between">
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
