'use client'
import type { Dispatch, FC, SetStateAction } from 'react'
import { Fragment } from 'react'

import type { GetApiPermissionApiArg } from '@/shared/api'
import { Icon, RefetchButton } from '@/shared/kit'
import { Button, Input, Label } from '@/shared/ui'

export const Filter: FC<{
	refetchFn: VoidFunction
	resetFilters: VoidFunction
	applyFilters: VoidFunction
	setFormFilter: Dispatch<SetStateAction<GetApiPermissionApiArg>>
	formFilter: GetApiPermissionApiArg
	globalFilter: GetApiPermissionApiArg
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
						className="bg-slate-50"
						icon={<Icon name="Search" />}
						iconPosition="right"
						onChange={(e) =>
							setFormFilter((prev) => ({
								...prev,
								userDefinedName: e.target.value
							}))
						}
						placeholder="اسم الوصول"
						value={formFilter.userDefinedName ?? ''}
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
		</Fragment>
	)
}
