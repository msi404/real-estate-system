import { formOptions } from '@tanstack/react-form'

import { withForm } from '@/shared/models'

const formOpts = formOptions({
	defaultValues: {
		newPricePerMeter: '',
		contractTotalAmount: '',
		managementAmount: '',
		downPayment: '',
		additionalCostsNote: '',
		downPaymentType: '',
		deliveryDuration: ''
	}
})

export const PriceInformationForm = withForm({
	...formOpts,
	render: function Render({ form }) {
		return (
			<form.AppForm>
				<div className="grid gap-4">
					<div className="flex-col flex items-start md:flex-row md:justify-between gap-3">
						<form.AppField name="newPricePerMeter">
							{({ CurrencyField }) => (
								<CurrencyField
									placeholder="سعر المتر (د.ع)"
									label="سعر المتر (د.ع)"
								/>
							)}
						</form.AppField>
						<form.AppField name="contractTotalAmount">
							{({ CurrencyField }) => (
								<CurrencyField
									label="المبلغ الكلي للعقد (د.ع)"
									placeholder="المبلغ الكلي للعقد (د.ع)"
								/>
							)}
						</form.AppField>
					</div>
					<div className="flex-col flex items-start md:flex-row md:justify-between gap-3">
						<form.AppField name="managementAmount">
							{({ PercentageField }) => (
								<PercentageField
									placeholder="الرسوم الادارية %"
									label="الرسوم الادارية %"
								/>
							)}
						</form.AppField>
						<form.AppField name="additionalCostsNote">
							{({ TextField }) => (
								<TextField placeholder="الملاحظات" label="الملاحظات" />
							)}
						</form.AppField>
					</div>
					<div className="flex-col flex items-start md:flex-row md:justify-between gap-3">
						<form.AppField name="downPayment">
							{({ CurrencyField }) => (
								<CurrencyField placeholder="المقدمة %" label="المقدمة %" />
							)}
						</form.AppField>
						<form.AppField name="downPaymentType">
							{({ TextField }) => (
								<TextField placeholder="نوع المقدمة" label="نوع المقدمة" />
							)}
						</form.AppField>
					</div>
					<div className="flex-col flex items-start md:flex-row">
						<form.AppField name="deliveryDuration">
							{({ NumberField }) => (
								<NumberField
									label="مدة التسليم (يوم)"
									placeholder="مدة التسليم (يوم)"
								/>
							)}
						</form.AppField>
					</div>
				</div>
			</form.AppForm>
		)
	}
})
