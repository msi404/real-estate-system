'use client'
import type { Dispatch, FC, SetStateAction } from 'react'
import { Fragment } from 'react'

import type { GetApiContractsStatsApiArg } from '@/shared/api'
import { Icon } from '@/shared/kit'
import { InputRow, RefetchButton } from '@/shared/kit'
import { Button, Input, Label } from '@/shared/ui'

export const ToolbarOptions: FC<{
	refetchFn: VoidFunction
	resetFilters: VoidFunction
	applyFilters: VoidFunction
	setFormFilter: Dispatch<SetStateAction<GetApiContractsStatsApiArg>>
	formFilter: GetApiContractsStatsApiArg
	globalFilter: GetApiContractsStatsApiArg
	isFetching: boolean
}> = ({
	refetchFn,
	resetFilters,
	applyFilters,
	setFormFilter,
	formFilter,
	globalFilter,
	isFetching
}) => {
	const hasFormFilterValues = Object.values(formFilter).some(
		(val) => val !== '' && val !== undefined
	)
	const hasGlobalFilterValues = Object.values(globalFilter).some(
		(val) => val !== '' && val !== undefined
	)
	return (
		<Fragment>
			<div className="flex md:flex-wrap items-center gap-8 w-3xl">
				<InputRow className="w-full">
					<Label className="flex md:gap-10 w-full">
						<div>الاسم</div>
						<Input
							icon={<Icon name="Search" />}
							iconPosition="right"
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
					<Label className="flex w-full">
						<div>رقم العقد</div>
						<Input
							type="number"
							icon={<Icon name="Search" />}
							iconPosition="right"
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
				</InputRow>
				<InputRow className="w-full">
					<Label className="flex w-full">
						<div>رقم الاستمارة</div>
						<Input
							type="number"
							icon={<Icon name="Search" />}
							iconPosition="right"
							onChange={(e) =>
								setFormFilter((prev) => ({
									...prev,
									contractNumber: e.target.value
								}))
							}
							placeholder="رقم الاستمارة"
							value={formFilter.contractNumber ?? ''}
						/>
					</Label>
					<Label className="flex md:gap-5 gap-7 w-full">
						<div>الوحدة</div>
						<Input
							icon={<Icon name="Search" />}
							iconPosition="right"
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
				</InputRow>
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
		</Fragment>
	)
}
