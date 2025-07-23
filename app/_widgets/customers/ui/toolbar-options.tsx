'use client'
import type { Dispatch, FC, SetStateAction } from 'react'
import { Fragment } from 'react'

import type { GetApiCustomersApiArg } from '@/shared/api'
import { Icon } from '@/shared/kit'
import { RefetchButton } from '@/shared/kit'
import { Button, Input, Label } from '@/shared/ui'

export const ToolbarOptions: FC<{
	refetchFn: VoidFunction
	resetFilters: VoidFunction
	applyFilters: VoidFunction
	setFormFilter: Dispatch<SetStateAction<GetApiCustomersApiArg>>
	formFilter: GetApiCustomersApiArg
	globalFilter: GetApiCustomersApiArg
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
			<div className="flex gap-8">
				<Label>
					<div className="">الاسم</div>
					<Input
						data-test="customer-name"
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
					<div>رقم الهاتف</div>
					<Input
						data-test="customer-phone"
						className="bg-slate-50"
						icon={<Icon name="Search" />}
						iconPosition="right"
						onChange={(e) =>
							setFormFilter((prev) => ({
								...prev,
								phoneNumber: e.target.value
							}))
						}
						placeholder="رقم الهاتف"
						value={formFilter.phoneNumber ?? ''}
					/>
				</Label>
			</div>
			<div className="space-x-3 flex justify-center items-center">
				<RefetchButton
					data-test="refetch-customers"
					isFetching={isFetching}
					refetch={refetchFn}
				/>
				<Button
					data-test="search-customers"
					disabled={!hasFormFilterValues}
					onClick={applyFilters}
				>
					بحث
				</Button>
				<Button
					data-test="clear-search"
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
