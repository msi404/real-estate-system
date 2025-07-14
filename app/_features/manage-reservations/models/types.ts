import type {
	CustomerAddressDto,
	CustomerIdentityDto,
	CustomerResidenceDto,
	PriceInformationDto
} from '@/features/manage-reservations/models'

export type Status = FormityStatus | EndStatus

export type FormityStatus = {
	type: 'formity'
	moving: 'next' | 'back' | false
	submitting: boolean
}

export type EndStatus = {
	type: 'end'
}

export type PriceInformationAndPropertyDto = PriceInformationDto
export type CustomerAndAddressAndIdentityAndResidenceDto = CustomerAddressDto &
	CustomerIdentityDto &
	CustomerResidenceDto
