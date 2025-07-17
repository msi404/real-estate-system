'use client'
import Link from 'next/link'
import type { Dispatch, FC, SetStateAction } from 'react'
import { Fragment } from 'react'

// import { CreateDialog } from '@/features/manage-reservations/ui'
import type { GetApiContractsApiArg } from '@/shared/api'
import { Icon } from '@/shared/kit'
import { RefetchButton } from '@/shared/kit'
import { Button, Input, Label } from '@/shared/ui'

export const ToolbarOptions: FC<{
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
				{/* <CreateDialog /> */}
				<Button asChild>
					<Link href="/reservations/create">
						<Icon name="SquarePen" />
						اضافة استمارة حجز
					</Link>
				</Button>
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
