'use client'
import type { Dispatch, FC, SetStateAction } from 'react'
import { Fragment } from 'react'

import type { GetApiContractsApiArg } from '@/shared/api'
import { Icon, RefetchButton } from '@/shared/kit'
import { Button, Input, Label } from '@/shared/ui'

export const Filter: FC<{
	refetchFn: VoidFunction
	resetFilters: VoidFunction
	applyFilters: VoidFunction
	setFormFilter: Dispatch<SetStateAction<GetApiContractsApiArg>>
	formFilter: GetApiContractsApiArg
	globalFilter: GetApiContractsApiArg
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
			<div className="flex md:flex-wrap gap-4 mx-4">
				<Label className="md:gap-4">
					<div className="">العقد</div>
					<Input
						data-test="contract-number"
						className="bg-slate-50"
						icon={<Icon name="Search" />}
						iconPosition="right"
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
						data-test="contract-customer-name"
						className="bg-slate-50"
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
				<Label>
					<div>الوحدة</div>
					<Input
						data-test="contract-unit-name"
						className="bg-slate-50"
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
			</div>
			<div className="space-x-3 flex justify-center items-center">
				<RefetchButton
					data-test="refetch-contracts"
					isFetching={isFetching}
					refetch={refetchFn}
				/>
				<Button
					data-test="search-contracts"
					disabled={!hasFormFilterValues}
					onClick={applyFilters}
				>
					بحث
				</Button>
				<Button
					data-test="clear-contracts"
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
