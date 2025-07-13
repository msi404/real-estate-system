import { formOptions } from '@tanstack/react-form'

import type { CustomerAndAddressAndIdentityAndResidenceDto } from '@/features/manage-reservations/models'
import { withForm } from '@/shared/models'

const formOpts = formOptions({
	defaultValues: {
		govId: '',
		zone: '',
		street: '',
		propertyNumber: '',
		familyNumber: '',
		identityNumber: '',
		residenceNumber: '',
		residenceFormNumber: '',
		residenceAddress: ''
	} as CustomerAndAddressAndIdentityAndResidenceDto
})

const statesTypes: { value: string; label: string }[] = [
	{ value: 'بغداد', label: 'بغداد' },
	{ value: 'نينوى', label: 'نينوى' },
	{ value: 'البصرة', label: 'البصرة' },
	{ value: 'أربيل', label: 'أربيل' },
	{ value: 'الأنبار', label: 'الأنبار' },
	{ value: 'بابل', label: 'بابل' },
	{ value: 'الديوانية', label: 'الديوانية' },
	{ value: 'ذي قار', label: 'ذي قار' },
	{ value: 'ديالى', label: 'ديالى' },
	{ value: 'دهوك', label: 'دهوك' },
	{ value: 'السليمانية', label: 'السليمانية' },
	{ value: 'كربلاء', label: 'كربلاء' },
	{ value: 'كركوك', label: 'كركوك' },
	{ value: 'ميسان', label: 'ميسان' },
	{ value: 'المثنى', label: 'المثنى' },
	{ value: 'النجف', label: 'النجف' },
	{ value: 'واسط', label: 'واسط' },
	{ value: 'صلاح الدين', label: 'صلاح الدين' }
]

const baghdadNeighborhoods: { value: string; label: string }[] = [
	{ value: '601', label: 'المنصور (601)' },
	{ value: '602', label: 'اليرموك (602)' },
	{ value: '603', label: 'الحارثية (603)' },
	{ value: '604', label: 'الاسكان (604)' },
	{ value: '605', label: 'الجامعة (605)' },
	{ value: '606', label: 'العطيفية (606)' },
	{ value: '607', label: 'الاعظمية (607)' },
	{ value: '610', label: 'الكرادة (610)' },
	{ value: '611', label: 'الزعفرانية (611)' },
	{ value: '613', label: 'الدورة (613)' },
	{ value: '614', label: 'البياع (614)' },
	{ value: '615', label: 'الشعلة (615)' },
	{ value: '617', label: 'مدينة الصدر (617)' },
	{ value: '618', label: 'البلديات (618)' },
	{ value: '620', label: 'العبيدي (620)' },
	{ value: '621', label: 'العامرية (621)' },
	{ value: '622', label: 'الغزالية (622)' },
	{ value: '623', label: 'حي العامل (623)' },
	{ value: '624', label: 'حي الجهاد (624)' },
	{ value: '625', label: 'حي الخضراء (625)' },
	{ value: '626', label: 'حي العدل (626)' },
	{ value: '627', label: 'حي السلام (627)' },
	{ value: '628', label: 'حي الشرطة الرابعة (628)' },
	{ value: '629', label: 'حي الشرطة الخامسة (629)' },
	{ value: '630', label: 'حي الرسالة (630)' },
	{ value: '631', label: 'حي التراث (631)' },
	{ value: '632', label: 'حي الفرات (632)' },
	{ value: '633', label: 'حي المواصلات (633)' },
	{ value: '634', label: 'حي الاعلام (634)' },
	{ value: '635', label: 'حي الجامعة (635)' }
]

export const CustomerAddressForm = withForm({
	...formOpts,
	render: function Render({ form }) {
		return (
			<form.AppForm>
				<div className="grid gap-4">
					<div className="flex-col flex items-start md:flex-row md:justify-between gap-3">
						<form.AppField name="govId">
							{({ ComboboxField }) => (
								<ComboboxField
									options={statesTypes}
									placeholder="المحافظة"
									label="المحافظة"
								/>
							)}
						</form.AppField>
						<form.AppField name="zone">
							{({ SelectField }) => (
								<SelectField
									options={baghdadNeighborhoods}
									label="المحلة"
									placeholder="المحلة"
								/>
							)}
						</form.AppField>
					</div>
					<div className="flex-col flex items-start md:flex-row md:justify-between gap-3">
						<form.AppField name="street">
							{({ TextField }) => (
								<TextField placeholder="الزقاق" label="الزقاق" />
							)}
						</form.AppField>
						<form.AppField name="propertyNumber">
							{({ TextField }) => (
								<TextField placeholder="الدار" label="الدار" />
							)}
						</form.AppField>
					</div>
				</div>
			</form.AppForm>
		)
	}
})
