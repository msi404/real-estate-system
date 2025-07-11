'use client'
import type { Dispatch, FC, SetStateAction } from 'react'

import {
	type UpdateContractSettingCommandWithId,
	useUpdateContractSetting
} from '@/features/manage-contracts-settings/models'
import { InputRow } from '@/shared/kit'
import {
	Button,
	Dialog,
	DialogClose,
	DialogContent,
	DialogDescription,
	DialogFooter,
	DialogHeader,
	DialogTitle,
	Separator
} from '@/shared/ui'

const paymentMethods: { value: string | number; label: string }[] = [
	{
		value: 2,
		label: 'دفعات'
	},
	{
		value: 5,
		label: 'هدية'
	},
	{
		value: 6,
		label: 'مخصص'
	}
]
const downPaymentTypes: { value: string; label: string }[] = [
	{
		value: '1',
		label: 'نسبة مئوية'
	},
	{
		value: '2',
		label: 'مبلغ ثابت'
	}
]

export const EditDialog: FC<{
	item: UpdateContractSettingCommandWithId
	isDialogOpen: boolean
	setIsDialogOpen: Dispatch<SetStateAction<boolean>>
}> = ({ item, setIsDialogOpen, isDialogOpen }) => {
	const {
		form: {
			handleSubmit: onSubmit,
			AppForm: Form,
			AppField: Field,
			SubscribeButton: Submit
		},
		isLoadingUpdate
	} = useUpdateContractSetting(item, setIsDialogOpen)

	return (
		<Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
			<DialogContent>
				<DialogHeader className="mb-6">
					<DialogTitle>تعديل اعدادات عقد</DialogTitle>
					<DialogDescription>اعدادات عقد للتحكم بخصائص العقد</DialogDescription>
				</DialogHeader>
				<Separator className="absolute top-20" />
				<form
					className="flex flex-col gap-6"
					onSubmit={(e) => {
						e.preventDefault()
						e.stopPropagation()
						onSubmit()
					}}
				>
					<Form>
						<div className="grid gap-4">
							<InputRow>
								<Field name="name">
									{({ TextField }) => (
										<TextField
											placeholder="الاسم"
											disabled={isLoadingUpdate}
											label="الاسم"
										/>
									)}
								</Field>
								<Field name="paymentType">
									{({ SelectField }) => (
										<SelectField
											options={paymentMethods}
											label="نوع الدفعة"
											placeholder="نوع الدفعة"
											disabled={isLoadingUpdate}
										/>
									)}
								</Field>
							</InputRow>
							<InputRow>
								<Field name="managementAmount">
									{({ PercentageField }) => (
										<PercentageField
											placeholder="% الرسوم الادارية"
											disabled={isLoadingUpdate}
											label="% الرسوم الادارية"
										/>
									)}
								</Field>
								<Field name="pricePerMeter">
									{({ CurrencyField }) => (
										<CurrencyField
											placeholder="سعر المتر (د.ع)"
											disabled={isLoadingUpdate}
											label="سعر المتر (د.ع)"
										/>
									)}
								</Field>
							</InputRow>
							<div className="flex-col flex items-start md:flex-row">
								<Field name="downPayment">
									{({ PercentageField }) => (
										<PercentageField
											className="rounded-l-none"
											placeholder="% المقدمة"
											disabled={isLoadingUpdate}
											label="المقدمة"
										/>
									)}
								</Field>
								<Field name="downPaymentType">
									{({ SelectField }) => (
										<SelectField
											className="rounded-r-none py-[19px]"
											options={downPaymentTypes}
											label="نوع المقدمة"
											placeholder="نوع المقدمة"
											disabled={isLoadingUpdate}
										/>
									)}
								</Field>
							</div>
							<Separator className=" absolute hidden md:block md:bottom-20 left-0 right-0" />
							<DialogFooter className="mt-6">
								<Submit label="تعديل" />
								<DialogClose asChild>
									<Button variant="outline">الغاء</Button>
								</DialogClose>
							</DialogFooter>
						</div>
					</Form>
				</form>
			</DialogContent>
		</Dialog>
	)
}
