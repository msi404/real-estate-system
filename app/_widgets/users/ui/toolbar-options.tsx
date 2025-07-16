'use client'
import type { Dispatch, FC, SetStateAction } from 'react'
import { Fragment } from 'react'

import { CreateDialog } from '@/features/manage-users/ui'
import type { GetApiUserApiArg } from '@/shared/api'
import { Icon, RefetchButton } from '@/shared/kit'
import { Button, Input, Label } from '@/shared/ui'

export const ToolbarOptions: FC<{
	refetchFn: VoidFunction
	resetFilters: VoidFunction
	applyFilters: VoidFunction
	setFormFilter: Dispatch<SetStateAction<GetApiUserApiArg>>
	formFilter: GetApiUserApiArg
	globalFilter: GetApiUserApiArg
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
						className="bg-slate-50"
						icon={<Icon name="Search" />}
						iconPosition="right"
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
				<CreateDialog />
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
