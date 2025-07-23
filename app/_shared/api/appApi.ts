/* eslint-disable @typescript-eslint/no-explicit-any */
import { api } from '@/shared/lib/features/api-slice'
const injectedRtkApi = api.injectEndpoints({
	endpoints: (build) => ({
		getApiFacilities: build.query<
			GetApiFacilitiesApiResponse,
			GetApiFacilitiesApiArg
		>({
			query: (queryArg) => ({
				url: `/facilities`,
				headers: {
					'Accept-Language': queryArg['Accept-Language']
				},
				params: {
					Name: queryArg.name,
					ComplexId: queryArg.complexId,
					Skip: queryArg.skip,
					Take: queryArg.take
				}
			})
		}),
		postApiFacilities: build.mutation<
			PostApiFacilitiesApiResponse,
			PostApiFacilitiesApiArg
		>({
			query: (queryArg) => ({
				url: `/facilities`,
				method: 'POST',
				body: queryArg.createFacilityCommand,
				headers: {
					'Accept-Language': queryArg['Accept-Language']
				}
			})
		}),
		getApiFacilitiesById: build.query<
			GetApiFacilitiesByIdApiResponse,
			GetApiFacilitiesByIdApiArg
		>({
			query: (queryArg) => ({
				url: `/facilities/${queryArg.id}`,
				headers: {
					'Accept-Language': queryArg['Accept-Language']
				}
			})
		}),
		patchApiFacilitiesById: build.mutation<
			PatchApiFacilitiesByIdApiResponse,
			PatchApiFacilitiesByIdApiArg
		>({
			query: (queryArg) => ({
				url: `/facilities/${queryArg.id}`,
				method: 'PATCH',
				body: queryArg.updateFacilityCommand,
				headers: {
					'Accept-Language': queryArg['Accept-Language']
				}
			})
		}),
		deleteApiFacilitiesById: build.mutation<
			DeleteApiFacilitiesByIdApiResponse,
			DeleteApiFacilitiesByIdApiArg
		>({
			query: (queryArg) => ({
				url: `/facilities/${queryArg.id}`,
				method: 'DELETE',
				headers: {
					'Accept-Language': queryArg['Accept-Language']
				}
			})
		}),
		getApiAccountantaccounts: build.query<
			GetApiAccountantaccountsApiResponse,
			GetApiAccountantaccountsApiArg
		>({
			query: (queryArg) => ({
				url: `/accountantaccounts`,
				headers: {
					'Accept-Language': queryArg['Accept-Language']
				},
				params: {
					ParentAccountId: queryArg.parentAccountId,
					AccountTypeFilter: queryArg.accountTypeFilter,
					AccountStatusFilter: queryArg.accountStatusFilter,
					OnlyFirstLevelAccounts: queryArg.onlyFirstLevelAccounts,
					ThirdPartyId: queryArg.thirdPartyId,
					AccountNameOrNumber: queryArg.accountNameOrNumber,
					AccountNumber: queryArg.accountNumber,
					Skip: queryArg.skip,
					Take: queryArg.take
				}
			})
		}),
		getApiAccountantaccountsByIdStatement: build.query<
			GetApiAccountantaccountsByIdStatementApiResponse,
			GetApiAccountantaccountsByIdStatementApiArg
		>({
			query: (queryArg) => ({
				url: `/accountantaccounts/${queryArg.id}/statement`,
				headers: {
					'Accept-Language': queryArg['Accept-Language']
				},
				params: {
					FromDate: queryArg.fromDate,
					ToDate: queryArg.toDate,
					ContractIdOrNumber: queryArg.contractIdOrNumber,
					ContractIds: queryArg.contractIds,
					UnitName: queryArg.unitName,
					Skip: queryArg.skip,
					Take: queryArg.take
				}
			})
		}),
		getApiAdvertisementsByFileName: build.query<
			GetApiAdvertisementsByFileNameApiResponse,
			GetApiAdvertisementsByFileNameApiArg
		>({
			query: (queryArg) => ({
				url: `/advertisements/${queryArg.fileName}`,
				headers: {
					'Accept-Language': queryArg['Accept-Language']
				}
			})
		}),
		getApiAdvertisements: build.query<
			GetApiAdvertisementsApiResponse,
			GetApiAdvertisementsApiArg
		>({
			query: (queryArg) => ({
				url: `/advertisements`,
				headers: {
					'Accept-Language': queryArg['Accept-Language']
				},
				params: {
					Skip: queryArg.skip,
					Take: queryArg.take
				}
			})
		}),
		postApiAdvertisements: build.mutation<
			PostApiAdvertisementsApiResponse,
			PostApiAdvertisementsApiArg
		>({
			query: (queryArg) => ({
				url: `/advertisements`,
				method: 'POST',
				body: queryArg.body,
				headers: {
					'Accept-Language': queryArg['Accept-Language']
				}
			})
		}),
		putApiAdvertisements: build.mutation<
			PutApiAdvertisementsApiResponse,
			PutApiAdvertisementsApiArg
		>({
			query: (queryArg) => ({
				url: `/advertisements`,
				method: 'PUT',
				body: queryArg.updateAdvertisementCommand,
				headers: {
					'Accept-Language': queryArg['Accept-Language']
				}
			})
		}),
		deleteApiAdvertisementsById: build.mutation<
			DeleteApiAdvertisementsByIdApiResponse,
			DeleteApiAdvertisementsByIdApiArg
		>({
			query: (queryArg) => ({
				url: `/advertisements/${queryArg.id}`,
				method: 'DELETE',
				headers: {
					'Accept-Language': queryArg['Accept-Language']
				}
			})
		}),
		postApiAuth: build.mutation<PostApiAuthApiResponse, PostApiAuthApiArg>({
			query: (queryArg) => ({
				url: `/auth`,
				method: 'POST',
				body: queryArg.loginUserCommand,
				headers: {
					'Accept-Language': queryArg['Accept-Language']
				}
			})
		}),
		postApiAuthRefreshtoken: build.mutation<
			PostApiAuthRefreshtokenApiResponse,
			PostApiAuthRefreshtokenApiArg
		>({
			query: (queryArg) => ({
				url: `/auth/refreshtoken`,
				method: 'POST',
				body: queryArg.refreshTokenCommand,
				headers: {
					'Accept-Language': queryArg['Accept-Language']
				}
			})
		}),
		postApiAuthLogout: build.mutation<
			PostApiAuthLogoutApiResponse,
			PostApiAuthLogoutApiArg
		>({
			query: (queryArg) => ({
				url: `/auth/logout`,
				method: 'POST',
				body: queryArg.logoutCommand,
				headers: {
					'Accept-Language': queryArg['Accept-Language']
				}
			})
		}),
		getApiBanks: build.query<GetApiBanksApiResponse, GetApiBanksApiArg>({
			query: (queryArg) => ({
				url: `/banks`,
				headers: {
					'Accept-Language': queryArg['Accept-Language']
				},
				params: {
					Name: queryArg.name,
					Skip: queryArg.skip,
					Take: queryArg.take
				}
			})
		}),
		postApiBanks: build.mutation<PostApiBanksApiResponse, PostApiBanksApiArg>({
			query: (queryArg) => ({
				url: `/banks`,
				method: 'POST',
				body: queryArg.createBankForm,
				headers: {
					'Accept-Language': queryArg['Accept-Language']
				}
			})
		}),
		getApiBanksById: build.query<
			GetApiBanksByIdApiResponse,
			GetApiBanksByIdApiArg
		>({
			query: (queryArg) => ({
				url: `/banks/${queryArg.id}`,
				headers: {
					'Accept-Language': queryArg['Accept-Language']
				}
			})
		}),
		patchApiBanksById: build.mutation<
			PatchApiBanksByIdApiResponse,
			PatchApiBanksByIdApiArg
		>({
			query: (queryArg) => ({
				url: `/banks/${queryArg.id}`,
				method: 'PATCH',
				body: queryArg.updateBankForm,
				headers: {
					'Accept-Language': queryArg['Accept-Language']
				}
			})
		}),
		getApiBlocks: build.query<GetApiBlocksApiResponse, GetApiBlocksApiArg>({
			query: (queryArg) => ({
				url: `/blocks`,
				headers: {
					'Accept-Language': queryArg['Accept-Language']
				},
				params: {
					Name: queryArg.name,
					StatusId: queryArg.statusId,
					ZoneId: queryArg.zoneId,
					Skip: queryArg.skip,
					Take: queryArg.take
				}
			})
		}),
		postApiBlocks: build.mutation<
			PostApiBlocksApiResponse,
			PostApiBlocksApiArg
		>({
			query: (queryArg) => ({
				url: `/blocks`,
				method: 'POST',
				body: queryArg.createBlockForm,
				headers: {
					'Accept-Language': queryArg['Accept-Language']
				}
			})
		}),
		getApiBlocksById: build.query<
			GetApiBlocksByIdApiResponse,
			GetApiBlocksByIdApiArg
		>({
			query: (queryArg) => ({
				url: `/blocks/${queryArg.id}`,
				headers: {
					'Accept-Language': queryArg['Accept-Language']
				}
			})
		}),
		patchApiBlocksById: build.mutation<
			PatchApiBlocksByIdApiResponse,
			PatchApiBlocksByIdApiArg
		>({
			query: (queryArg) => ({
				url: `/blocks/${queryArg.id}`,
				method: 'PATCH',
				body: queryArg.updateBlockForm,
				headers: {
					'Accept-Language': queryArg['Accept-Language']
				}
			})
		}),
		deleteApiBlocksById: build.mutation<
			DeleteApiBlocksByIdApiResponse,
			DeleteApiBlocksByIdApiArg
		>({
			query: (queryArg) => ({
				url: `/blocks/${queryArg.id}`,
				method: 'DELETE',
				body: queryArg.deleteBlockForm,
				headers: {
					'Accept-Language': queryArg['Accept-Language']
				}
			})
		}),
		getApiBlockstatuses: build.query<
			GetApiBlockstatusesApiResponse,
			GetApiBlockstatusesApiArg
		>({
			query: (queryArg) => ({
				url: `/blockstatuses`,
				headers: {
					'Accept-Language': queryArg['Accept-Language']
				},
				params: {
					Name: queryArg.name,
					Skip: queryArg.skip,
					Take: queryArg.take
				}
			})
		}),
		postApiBlockstatuses: build.mutation<
			PostApiBlockstatusesApiResponse,
			PostApiBlockstatusesApiArg
		>({
			query: (queryArg) => ({
				url: `/blockstatuses`,
				method: 'POST',
				body: queryArg.createBlockStatusCommand,
				headers: {
					'Accept-Language': queryArg['Accept-Language']
				}
			})
		}),
		patchApiBlockstatusesById: build.mutation<
			PatchApiBlockstatusesByIdApiResponse,
			PatchApiBlockstatusesByIdApiArg
		>({
			query: (queryArg) => ({
				url: `/blockstatuses/${queryArg.id}`,
				method: 'PATCH',
				body: queryArg.updateBlockStatusCommand,
				headers: {
					'Accept-Language': queryArg['Accept-Language']
				}
			})
		}),
		deleteApiBlockstatusesById: build.mutation<
			DeleteApiBlockstatusesByIdApiResponse,
			DeleteApiBlockstatusesByIdApiArg
		>({
			query: (queryArg) => ({
				url: `/blockstatuses/${queryArg.id}`,
				method: 'DELETE',
				headers: {
					'Accept-Language': queryArg['Accept-Language']
				}
			})
		}),
		getApiComplexById: build.query<
			GetApiComplexByIdApiResponse,
			GetApiComplexByIdApiArg
		>({
			query: (queryArg) => ({
				url: `/complex/${queryArg.id}`,
				headers: {
					'Accept-Language': queryArg['Accept-Language']
				}
			})
		}),
		getApiComplexByIdHome: build.query<
			GetApiComplexByIdHomeApiResponse,
			GetApiComplexByIdHomeApiArg
		>({
			query: (queryArg) => ({
				url: `/complex/${queryArg.id}/home`,
				headers: {
					'Accept-Language': queryArg['Accept-Language']
				}
			})
		}),
		getApiComplexSummary: build.query<
			GetApiComplexSummaryApiResponse,
			GetApiComplexSummaryApiArg
		>({
			query: (queryArg) => ({
				url: `/complex/summary`,
				headers: {
					'Accept-Language': queryArg['Accept-Language']
				}
			})
		}),
		putApiComplex: build.mutation<
			PutApiComplexApiResponse,
			PutApiComplexApiArg
		>({
			query: (queryArg) => ({
				url: `/complex`,
				method: 'PUT',
				body: queryArg.updateComplexInfoCommand,
				headers: {
					'Accept-Language': queryArg['Accept-Language']
				}
			})
		}),
		getApiContractsStats: build.query<
			GetApiContractsStatsApiResponse,
			GetApiContractsStatsApiArg
		>({
			query: (queryArg) => ({
				url: `/contracts/stats`,
				headers: {
					'Accept-Language': queryArg['Accept-Language']
				},
				params: {
					ContractId: queryArg.contractId,
					ContractNumber: queryArg.contractNumber,
					UnitName: queryArg.unitName,
					CustomerName: queryArg.customerName,
					DateBefore: queryArg.dateBefore,
					DateAfter: queryArg.dateAfter,
					FormType: queryArg.formType,
					Skip: queryArg.skip,
					Take: queryArg.take
				}
			})
		}),
		getApiContracts: build.query<
			GetApiContractsApiResponse,
			GetApiContractsApiArg
		>({
			query: (queryArg) => ({
				url: `/contracts`,
				headers: {
					'Accept-Language': queryArg['Accept-Language']
				},
				params: {
					ContractId: queryArg.contractId,
					PaymentType: queryArg.paymentType,
					Status: queryArg.status,
					UnitName: queryArg.unitName,
					UnitId: queryArg.unitId,
					CustomerName: queryArg.customerName,
					FormType: queryArg.formType,
					CustomerPhoneNumber: queryArg.customerPhoneNumber,
					SearchTerm: queryArg.searchTerm,
					Skip: queryArg.skip,
					Take: queryArg.take
				}
			})
		}),
		postApiContracts: build.mutation<
			PostApiContractsApiResponse,
			PostApiContractsApiArg
		>({
			query: (queryArg) => ({
				url: `/contracts`,
				method: 'POST',
				body: queryArg.createContractCommand,
				headers: {
					'Accept-Language': queryArg['Accept-Language']
				}
			})
		}),
		getApiContractsMe: build.query<
			GetApiContractsMeApiResponse,
			GetApiContractsMeApiArg
		>({
			query: (queryArg) => ({
				url: `/contracts/me`,
				headers: {
					'Accept-Language': queryArg['Accept-Language']
				}
			})
		}),
		getApiContractsById: build.query<
			GetApiContractsByIdApiResponse,
			GetApiContractsByIdApiArg
		>({
			query: (queryArg) => ({
				url: `/contracts/${queryArg.id}`,
				headers: {
					'Accept-Language': queryArg['Accept-Language']
				}
			})
		}),
		patchApiContractsById: build.mutation<
			PatchApiContractsByIdApiResponse,
			PatchApiContractsByIdApiArg
		>({
			query: (queryArg) => ({
				url: `/contracts/${queryArg.id}`,
				method: 'PATCH',
				body: queryArg.updateContractCommand,
				headers: {
					'Accept-Language': queryArg['Accept-Language']
				}
			})
		}),
		postApiContractsByIdConvertToContract: build.mutation<
			PostApiContractsByIdConvertToContractApiResponse,
			PostApiContractsByIdConvertToContractApiArg
		>({
			query: (queryArg) => ({
				url: `/contracts/${queryArg.id}/convert-to-contract`,
				method: 'POST',
				body: queryArg.convertApplicationToContractCommand,
				headers: {
					'Accept-Language': queryArg['Accept-Language']
				}
			})
		}),
		putApiContractsByIdAddsignedcopy: build.mutation<
			PutApiContractsByIdAddsignedcopyApiResponse,
			PutApiContractsByIdAddsignedcopyApiArg
		>({
			query: (queryArg) => ({
				url: `/contracts/${queryArg.id}/addsignedcopy`,
				method: 'PUT',
				body: queryArg.addContractSignedCopyForm,
				headers: {
					'Accept-Language': queryArg['Accept-Language']
				}
			})
		}),
		putApiContractsByIdStatus: build.mutation<
			PutApiContractsByIdStatusApiResponse,
			PutApiContractsByIdStatusApiArg
		>({
			query: (queryArg) => ({
				url: `/contracts/${queryArg.id}/status`,
				method: 'PUT',
				body: queryArg.changeContractStatusForm,
				headers: {
					'Accept-Language': queryArg['Accept-Language']
				}
			})
		}),
		postApiContractsAttachment: build.mutation<
			PostApiContractsAttachmentApiResponse,
			PostApiContractsAttachmentApiArg
		>({
			query: (queryArg) => ({
				url: `/contracts/attachment`,
				method: 'POST',
				body: queryArg.body,
				headers: {
					'Accept-Language': queryArg['Accept-Language']
				}
			})
		}),
		postApiContractsettings: build.mutation<
			PostApiContractsettingsApiResponse,
			PostApiContractsettingsApiArg
		>({
			query: (queryArg) => ({
				url: `/contractsettings`,
				method: 'POST',
				body: queryArg.createContractSettingCommand,
				headers: {
					'Accept-Language': queryArg['Accept-Language']
				}
			})
		}),
		getApiContractsettings: build.query<
			GetApiContractsettingsApiResponse,
			GetApiContractsettingsApiArg
		>({
			query: (queryArg) => ({
				url: `/contractsettings`,
				headers: {
					'Accept-Language': queryArg['Accept-Language']
				},
				params: {
					Name: queryArg.name,
					Skip: queryArg.skip,
					Take: queryArg.take
				}
			})
		}),
		patchApiContractsettingsById: build.mutation<
			PatchApiContractsettingsByIdApiResponse,
			PatchApiContractsettingsByIdApiArg
		>({
			query: (queryArg) => ({
				url: `/contractsettings/${queryArg.id}`,
				method: 'PATCH',
				body: queryArg.updateContractSettingCommand,
				headers: {
					'Accept-Language': queryArg['Accept-Language']
				}
			})
		}),
		getApiContractsettingsById: build.query<
			GetApiContractsettingsByIdApiResponse,
			GetApiContractsettingsByIdApiArg
		>({
			query: (queryArg) => ({
				url: `/contractsettings/${queryArg.id}`,
				headers: {
					'Accept-Language': queryArg['Accept-Language']
				}
			})
		}),
		getApiCustomers: build.query<
			GetApiCustomersApiResponse,
			GetApiCustomersApiArg
		>({
			query: (queryArg) => ({
				url: `/customers`,
				headers: {
					'Accept-Language': queryArg['Accept-Language']
				},
				params: {
					PhoneNumber: queryArg.phoneNumber,
					CustomerName: queryArg.customerName,
					Skip: queryArg.skip,
					Take: queryArg.take
				}
			})
		}),
		getApiCustomersById: build.query<
			GetApiCustomersByIdApiResponse,
			GetApiCustomersByIdApiArg
		>({
			query: (queryArg) => ({
				url: `/customers/${queryArg.id}`,
				headers: {
					'Accept-Language': queryArg['Accept-Language']
				}
			})
		}),
		putApiCustomersById: build.mutation<
			PutApiCustomersByIdApiResponse,
			PutApiCustomersByIdApiArg
		>({
			query: (queryArg) => ({
				url: `/customers/${queryArg.id}`,
				method: 'PUT',
				body: queryArg.updateCustomerCommand,
				headers: {
					'Accept-Language': queryArg['Accept-Language']
				}
			})
		}),
		postApiCustomersRegister: build.mutation<
			PostApiCustomersRegisterApiResponse,
			PostApiCustomersRegisterApiArg
		>({
			query: (queryArg) => ({
				url: `/customers/register`,
				method: 'POST',
				body: queryArg.registerCustomerCommand,
				headers: {
					'Accept-Language': queryArg['Accept-Language']
				}
			})
		}),
		postApiCustomersConfirmRegistration: build.mutation<
			PostApiCustomersConfirmRegistrationApiResponse,
			PostApiCustomersConfirmRegistrationApiArg
		>({
			query: (queryArg) => ({
				url: `/customers/confirm-registration`,
				method: 'POST',
				body: queryArg.confirmMyCustomerAccountRegistrationCommand,
				headers: {
					'Accept-Language': queryArg['Accept-Language']
				}
			})
		}),
		postApiCustomersLoginByOtp: build.mutation<
			PostApiCustomersLoginByOtpApiResponse,
			PostApiCustomersLoginByOtpApiArg
		>({
			query: (queryArg) => ({
				url: `/customers/login-by-otp`,
				method: 'POST',
				body: queryArg.loginToMyCustomerAccountByOtpCommand,
				headers: {
					'Accept-Language': queryArg['Accept-Language']
				}
			})
		}),
		getApiCustomersMeAttachments: build.query<
			GetApiCustomersMeAttachmentsApiResponse,
			GetApiCustomersMeAttachmentsApiArg
		>({
			query: (queryArg) => ({
				url: `/customers/me/attachments`,
				headers: {
					'Accept-Language': queryArg['Accept-Language']
				}
			})
		}),
		putApiCustomersMeAttachments: build.mutation<
			PutApiCustomersMeAttachmentsApiResponse,
			PutApiCustomersMeAttachmentsApiArg
		>({
			query: (queryArg) => ({
				url: `/customers/me/attachments`,
				method: 'PUT',
				body: queryArg.body,
				headers: {
					'Accept-Language': queryArg['Accept-Language']
				}
			})
		}),
		deleteApiCustomersMeAttachmentsById: build.mutation<
			DeleteApiCustomersMeAttachmentsByIdApiResponse,
			DeleteApiCustomersMeAttachmentsByIdApiArg
		>({
			query: (queryArg) => ({
				url: `/customers/me/attachments/${queryArg.id}`,
				method: 'DELETE',
				headers: {
					'Accept-Language': queryArg['Accept-Language']
				}
			})
		}),
		getApiCustomersByIdAttachments: build.query<
			GetApiCustomersByIdAttachmentsApiResponse,
			GetApiCustomersByIdAttachmentsApiArg
		>({
			query: (queryArg) => ({
				url: `/customers/${queryArg.id}/attachments`,
				headers: {
					'Accept-Language': queryArg['Accept-Language']
				}
			})
		}),
		getApiFaq: build.query<GetApiFaqApiResponse, GetApiFaqApiArg>({
			query: (queryArg) => ({
				url: `/faq`,
				headers: {
					'Accept-Language': queryArg['Accept-Language']
				}
			})
		}),
		postApiFaq: build.mutation<PostApiFaqApiResponse, PostApiFaqApiArg>({
			query: (queryArg) => ({
				url: `/faq`,
				method: 'POST',
				body: queryArg.createFaqCommand,
				headers: {
					'Accept-Language': queryArg['Accept-Language']
				}
			})
		}),
		putApiFaq: build.mutation<PutApiFaqApiResponse, PutApiFaqApiArg>({
			query: (queryArg) => ({
				url: `/faq`,
				method: 'PUT',
				body: queryArg.updateFaqCommand,
				headers: {
					'Accept-Language': queryArg['Accept-Language']
				}
			})
		}),
		getApiFaqSummary: build.query<
			GetApiFaqSummaryApiResponse,
			GetApiFaqSummaryApiArg
		>({
			query: (queryArg) => ({
				url: `/faq/summary`,
				headers: {
					'Accept-Language': queryArg['Accept-Language']
				}
			})
		}),
		deleteApiFaqById: build.mutation<
			DeleteApiFaqByIdApiResponse,
			DeleteApiFaqByIdApiArg
		>({
			query: (queryArg) => ({
				url: `/faq/${queryArg.id}`,
				method: 'DELETE',
				headers: {
					'Accept-Language': queryArg['Accept-Language']
				}
			})
		}),
		getApiFilesByContainerNameAndFileName: build.query<
			GetApiFilesByContainerNameAndFileNameApiResponse,
			GetApiFilesByContainerNameAndFileNameApiArg
		>({
			query: (queryArg) => ({
				url: `/files/${queryArg.containerName}/${queryArg.fileName}`,
				headers: {
					'Accept-Language': queryArg['Accept-Language']
				}
			})
		}),
		postApiJournals: build.mutation<
			PostApiJournalsApiResponse,
			PostApiJournalsApiArg
		>({
			query: (queryArg) => ({
				url: `/journals`,
				method: 'POST',
				body: queryArg.createJournalCommand,
				headers: {
					'Accept-Language': queryArg['Accept-Language']
				}
			})
		}),
		getApiJournals: build.query<
			GetApiJournalsApiResponse,
			GetApiJournalsApiArg
		>({
			query: (queryArg) => ({
				url: `/journals`,
				headers: {
					'Accept-Language': queryArg['Accept-Language']
				},
				params: {
					AccountId: queryArg.accountId,
					FromDate: queryArg.fromDate,
					ToDate: queryArg.toDate,
					JournalTypes: queryArg.journalTypes,
					ContractNumber: queryArg.contractNumber,
					InvoiceNumber: queryArg.invoiceNumber,
					Skip: queryArg.skip,
					Take: queryArg.take
				}
			})
		}),
		putApiJournals: build.mutation<
			PutApiJournalsApiResponse,
			PutApiJournalsApiArg
		>({
			query: (queryArg) => ({
				url: `/journals`,
				method: 'PUT',
				body: queryArg.updateJournalCommand,
				headers: {
					'Accept-Language': queryArg['Accept-Language']
				}
			})
		}),
		getApiJournalsByJournalId: build.query<
			GetApiJournalsByJournalIdApiResponse,
			GetApiJournalsByJournalIdApiArg
		>({
			query: (queryArg) => ({
				url: `/journals/${queryArg.journalId}`,
				headers: {
					'Accept-Language': queryArg['Accept-Language']
				},
				params: {
					IncludeChangesHistory: queryArg.includeChangesHistory
				}
			})
		}),
		deleteApiJournalsByJournalId: build.mutation<
			DeleteApiJournalsByJournalIdApiResponse,
			DeleteApiJournalsByJournalIdApiArg
		>({
			query: (queryArg) => ({
				url: `/journals/${queryArg.journalId}`,
				method: 'DELETE',
				headers: {
					'Accept-Language': queryArg['Accept-Language']
				}
			})
		}),
		getApiPaymenttemplate: build.query<
			GetApiPaymenttemplateApiResponse,
			GetApiPaymenttemplateApiArg
		>({
			query: (queryArg) => ({
				url: `/paymenttemplate`,
				headers: {
					'Accept-Language': queryArg['Accept-Language']
				},
				params: {
					Name: queryArg.name,
					UnitId: queryArg.unitId,
					PaymentType: queryArg.paymentType,
					Skip: queryArg.skip,
					Take: queryArg.take
				}
			})
		}),
		postApiPaymenttemplate: build.mutation<
			PostApiPaymenttemplateApiResponse,
			PostApiPaymenttemplateApiArg
		>({
			query: (queryArg) => ({
				url: `/paymenttemplate`,
				method: 'POST',
				body: queryArg.createPaymentTemplateCommand,
				headers: {
					'Accept-Language': queryArg['Accept-Language']
				}
			})
		}),
		getApiPaymenttemplateById: build.query<
			GetApiPaymenttemplateByIdApiResponse,
			GetApiPaymenttemplateByIdApiArg
		>({
			query: (queryArg) => ({
				url: `/paymenttemplate/${queryArg.id}`,
				headers: {
					'Accept-Language': queryArg['Accept-Language']
				}
			})
		}),
		patchApiPaymenttemplateById: build.mutation<
			PatchApiPaymenttemplateByIdApiResponse,
			PatchApiPaymenttemplateByIdApiArg
		>({
			query: (queryArg) => ({
				url: `/paymenttemplate/${queryArg.id}`,
				method: 'PATCH',
				body: queryArg.updatePaymentTemplateCommand,
				headers: {
					'Accept-Language': queryArg['Accept-Language']
				}
			})
		}),
		deleteApiPaymenttemplateById: build.mutation<
			DeleteApiPaymenttemplateByIdApiResponse,
			DeleteApiPaymenttemplateByIdApiArg
		>({
			query: (queryArg) => ({
				url: `/paymenttemplate/${queryArg.id}`,
				method: 'DELETE',
				headers: {
					'Accept-Language': queryArg['Accept-Language']
				}
			})
		}),
		patchApiPermissionById: build.mutation<
			PatchApiPermissionByIdApiResponse,
			PatchApiPermissionByIdApiArg
		>({
			query: (queryArg) => ({
				url: `/permission/${queryArg.id}`,
				method: 'PATCH',
				body: queryArg.updatePermissionForm,
				headers: {
					'Accept-Language': queryArg['Accept-Language']
				}
			})
		}),
		getApiPermission: build.query<
			GetApiPermissionApiResponse,
			GetApiPermissionApiArg
		>({
			query: (queryArg) => ({
				url: `/permission`,
				headers: {
					'Accept-Language': queryArg['Accept-Language']
				},
				params: {
					UserDefinedName: queryArg.userDefinedName,
					Skip: queryArg.skip,
					Take: queryArg.take
				}
			})
		}),
		getApiPermissiongroup: build.query<
			GetApiPermissiongroupApiResponse,
			GetApiPermissiongroupApiArg
		>({
			query: (queryArg) => ({
				url: `/permissiongroup`,
				headers: {
					'Accept-Language': queryArg['Accept-Language']
				},
				params: {
					Name: queryArg.name,
					Skip: queryArg.skip,
					Take: queryArg.take
				}
			})
		}),
		postApiPermissiongroup: build.mutation<
			PostApiPermissiongroupApiResponse,
			PostApiPermissiongroupApiArg
		>({
			query: (queryArg) => ({
				url: `/permissiongroup`,
				method: 'POST',
				body: queryArg.createPermissionGroupForm,
				headers: {
					'Accept-Language': queryArg['Accept-Language']
				}
			})
		}),
		getApiPermissiongroupById: build.query<
			GetApiPermissiongroupByIdApiResponse,
			GetApiPermissiongroupByIdApiArg
		>({
			query: (queryArg) => ({
				url: `/permissiongroup/${queryArg.id}`,
				headers: {
					'Accept-Language': queryArg['Accept-Language']
				}
			})
		}),
		patchApiPermissiongroupById: build.mutation<
			PatchApiPermissiongroupByIdApiResponse,
			PatchApiPermissiongroupByIdApiArg
		>({
			query: (queryArg) => ({
				url: `/permissiongroup/${queryArg.id}`,
				method: 'PATCH',
				body: queryArg.updatePermissionGroupForm,
				headers: {
					'Accept-Language': queryArg['Accept-Language']
				}
			})
		}),
		deleteApiPermissiongroupById: build.mutation<
			DeleteApiPermissiongroupByIdApiResponse,
			DeleteApiPermissiongroupByIdApiArg
		>({
			query: (queryArg) => ({
				url: `/permissiongroup/${queryArg.id}`,
				method: 'DELETE',
				headers: {
					'Accept-Language': queryArg['Accept-Language']
				}
			})
		}),
		patchApiPermissiongroupByIdPermissions: build.mutation<
			PatchApiPermissiongroupByIdPermissionsApiResponse,
			PatchApiPermissiongroupByIdPermissionsApiArg
		>({
			query: (queryArg) => ({
				url: `/permissiongroup/${queryArg.id}/permissions`,
				method: 'PATCH',
				body: queryArg.updateGroupPermissionsForm,
				headers: {
					'Accept-Language': queryArg['Accept-Language']
				}
			})
		}),
		getApiReportByContractId: build.query<
			GetApiReportByContractIdApiResponse,
			GetApiReportByContractIdApiArg
		>({
			query: (queryArg) => ({
				url: `/report/${queryArg.contractId}`,
				headers: {
					'Accept-Language': queryArg['Accept-Language']
				}
			})
		}),
		getApiReportUnitsReport: build.query<
			GetApiReportUnitsReportApiResponse,
			GetApiReportUnitsReportApiArg
		>({
			query: (queryArg) => ({
				url: `/report/units-report`,
				headers: {
					'Accept-Language': queryArg['Accept-Language']
				},
				params: {
					UnitId: queryArg.unitId,
					ContractId: queryArg.contractId,
					BlockId: queryArg.blockId,
					ZoneId: queryArg.zoneId,
					FromDate: queryArg.fromDate,
					ToDate: queryArg.toDate,
					FormType: queryArg.formType,
					Skip: queryArg.skip,
					Take: queryArg.take
				}
			})
		}),
		getApiReportApplicationsByContractId: build.query<
			GetApiReportApplicationsByContractIdApiResponse,
			GetApiReportApplicationsByContractIdApiArg
		>({
			query: (queryArg) => ({
				url: `/report/applications/${queryArg.contractId}`,
				headers: {
					'Accept-Language': queryArg['Accept-Language']
				}
			})
		}),
		getApiReportPayments: build.query<
			GetApiReportPaymentsApiResponse,
			GetApiReportPaymentsApiArg
		>({
			query: (queryArg) => ({
				url: `/report/payments`,
				headers: {
					'Accept-Language': queryArg['Accept-Language']
				},
				params: {
					FromDate: queryArg.fromDate,
					ToDate: queryArg.toDate,
					ContractId: queryArg.contractId,
					ReceiptNumber: queryArg.receiptNumber,
					Skip: queryArg.skip,
					Take: queryArg.take
				}
			})
		}),
		getApiReportJournalByJournalId: build.query<
			GetApiReportJournalByJournalIdApiResponse,
			GetApiReportJournalByJournalIdApiArg
		>({
			query: (queryArg) => ({
				url: `/report/journal/${queryArg.journalId}`,
				headers: {
					'Accept-Language': queryArg['Accept-Language']
				}
			})
		}),
		getApiServicetypes: build.query<
			GetApiServicetypesApiResponse,
			GetApiServicetypesApiArg
		>({
			query: (queryArg) => ({
				url: `/servicetypes`,
				headers: {
					'Accept-Language': queryArg['Accept-Language']
				},
				params: {
					Name: queryArg.name,
					Skip: queryArg.skip,
					Take: queryArg.take
				}
			})
		}),
		postApiServicetypes: build.mutation<
			PostApiServicetypesApiResponse,
			PostApiServicetypesApiArg
		>({
			query: (queryArg) => ({
				url: `/servicetypes`,
				method: 'POST',
				body: queryArg.createServiceTypeForm,
				headers: {
					'Accept-Language': queryArg['Accept-Language']
				}
			})
		}),
		getApiServicetypesById: build.query<
			GetApiServicetypesByIdApiResponse,
			GetApiServicetypesByIdApiArg
		>({
			query: (queryArg) => ({
				url: `/servicetypes/${queryArg.id}`,
				headers: {
					'Accept-Language': queryArg['Accept-Language']
				}
			})
		}),
		patchApiServicetypesById: build.mutation<
			PatchApiServicetypesByIdApiResponse,
			PatchApiServicetypesByIdApiArg
		>({
			query: (queryArg) => ({
				url: `/servicetypes/${queryArg.id}`,
				method: 'PATCH',
				body: queryArg.updateServiceTypeForm,
				headers: {
					'Accept-Language': queryArg['Accept-Language']
				}
			})
		}),
		deleteApiServicetypesById: build.mutation<
			DeleteApiServicetypesByIdApiResponse,
			DeleteApiServicetypesByIdApiArg
		>({
			query: (queryArg) => ({
				url: `/servicetypes/${queryArg.id}`,
				method: 'DELETE',
				headers: {
					'Accept-Language': queryArg['Accept-Language']
				}
			})
		}),
		getApiSettings: build.query<
			GetApiSettingsApiResponse,
			GetApiSettingsApiArg
		>({
			query: (queryArg) => ({
				url: `/settings`,
				headers: {
					'Accept-Language': queryArg['Accept-Language']
				}
			})
		}),
		getApiTermsandconditionsDownload: build.query<
			GetApiTermsandconditionsDownloadApiResponse,
			GetApiTermsandconditionsDownloadApiArg
		>({
			query: (queryArg) => ({
				url: `/termsandconditions/download`,
				headers: {
					'Accept-Language': queryArg['Accept-Language']
				}
			})
		}),
		getApiTermsandconditions: build.query<
			GetApiTermsandconditionsApiResponse,
			GetApiTermsandconditionsApiArg
		>({
			query: (queryArg) => ({
				url: `/termsandconditions`,
				headers: {
					'Accept-Language': queryArg['Accept-Language']
				}
			})
		}),
		getApiUnits: build.query<GetApiUnitsApiResponse, GetApiUnitsApiArg>({
			query: (queryArg) => ({
				url: `/units`,
				headers: {
					'Accept-Language': queryArg['Accept-Language']
				},
				params: {
					Name: queryArg.name,
					Status: queryArg.status,
					Priority: queryArg.priority,
					BlockId: queryArg.blockId,
					ZoneId: queryArg.zoneId,
					Skip: queryArg.skip,
					Take: queryArg.take
				}
			})
		}),
		postApiUnits: build.mutation<PostApiUnitsApiResponse, PostApiUnitsApiArg>({
			query: (queryArg) => ({
				url: `/units`,
				method: 'POST',
				body: queryArg.createUnitCommand,
				headers: {
					'Accept-Language': queryArg['Accept-Language']
				}
			})
		}),
		getApiUnitsMe: build.query<GetApiUnitsMeApiResponse, GetApiUnitsMeApiArg>({
			query: (queryArg) => ({
				url: `/units/me`,
				headers: {
					'Accept-Language': queryArg['Accept-Language']
				}
			})
		}),
		getApiUnitsById: build.query<
			GetApiUnitsByIdApiResponse,
			GetApiUnitsByIdApiArg
		>({
			query: (queryArg) => ({
				url: `/units/${queryArg.id}`,
				headers: {
					'Accept-Language': queryArg['Accept-Language']
				}
			})
		}),
		patchApiUnitsById: build.mutation<
			PatchApiUnitsByIdApiResponse,
			PatchApiUnitsByIdApiArg
		>({
			query: (queryArg) => ({
				url: `/units/${queryArg.id}`,
				method: 'PATCH',
				body: queryArg.updateUnitCommand,
				headers: {
					'Accept-Language': queryArg['Accept-Language']
				}
			})
		}),
		deleteApiUnitsById: build.mutation<
			DeleteApiUnitsByIdApiResponse,
			DeleteApiUnitsByIdApiArg
		>({
			query: (queryArg) => ({
				url: `/units/${queryArg.id}`,
				method: 'DELETE',
				headers: {
					'Accept-Language': queryArg['Accept-Language']
				}
			})
		}),
		getApiUnitsGalleryByGalleryItemIdDownload: build.query<
			GetApiUnitsGalleryByGalleryItemIdDownloadApiResponse,
			GetApiUnitsGalleryByGalleryItemIdDownloadApiArg
		>({
			query: (queryArg) => ({
				url: `/units/gallery/${queryArg.galleryItemId}/download`,
				headers: {
					'Accept-Language': queryArg['Accept-Language']
				}
			})
		}),
		getApiUnitsByUnitIdProgressMeDownloadAndFileId: build.query<
			GetApiUnitsByUnitIdProgressMeDownloadAndFileIdApiResponse,
			GetApiUnitsByUnitIdProgressMeDownloadAndFileIdApiArg
		>({
			query: (queryArg) => ({
				url: `/units/${queryArg.unitId}/progress/me/download/${queryArg.fileId}`,
				headers: {
					'Accept-Language': queryArg['Accept-Language']
				}
			})
		}),
		getApiUnitsByUnitIdMePayments: build.query<
			GetApiUnitsByUnitIdMePaymentsApiResponse,
			GetApiUnitsByUnitIdMePaymentsApiArg
		>({
			query: (queryArg) => ({
				url: `/units/${queryArg.unitId}/me/payments`,
				headers: {
					'Accept-Language': queryArg['Accept-Language']
				}
			})
		}),
		getApiUnitsProgressMe: build.query<
			GetApiUnitsProgressMeApiResponse,
			GetApiUnitsProgressMeApiArg
		>({
			query: (queryArg) => ({
				url: `/units/progress/me`,
				headers: {
					'Accept-Language': queryArg['Accept-Language']
				},
				params: {
					UnitId: queryArg.unitId
				}
			})
		}),
		getApiUnitsProgress: build.query<
			GetApiUnitsProgressApiResponse,
			GetApiUnitsProgressApiArg
		>({
			query: (queryArg) => ({
				url: `/units/progress`,
				headers: {
					'Accept-Language': queryArg['Accept-Language']
				},
				params: {
					UnitId: queryArg.unitId
				}
			})
		}),
		postApiUnitsProgress: build.mutation<
			PostApiUnitsProgressApiResponse,
			PostApiUnitsProgressApiArg
		>({
			query: (queryArg) => ({
				url: `/units/progress`,
				method: 'POST',
				body: queryArg.body,
				headers: {
					'Accept-Language': queryArg['Accept-Language']
				}
			})
		}),
		putApiUnitsProgress: build.mutation<
			PutApiUnitsProgressApiResponse,
			PutApiUnitsProgressApiArg
		>({
			query: (queryArg) => ({
				url: `/units/progress`,
				method: 'PUT',
				body: queryArg.updateUnitProgressCommand,
				headers: {
					'Accept-Language': queryArg['Accept-Language']
				}
			})
		}),
		deleteApiUnitsProgressById: build.mutation<
			DeleteApiUnitsProgressByIdApiResponse,
			DeleteApiUnitsProgressByIdApiArg
		>({
			query: (queryArg) => ({
				url: `/units/progress/${queryArg.id}`,
				method: 'DELETE',
				headers: {
					'Accept-Language': queryArg['Accept-Language']
				}
			})
		}),
		getApiUserById: build.query<
			GetApiUserByIdApiResponse,
			GetApiUserByIdApiArg
		>({
			query: (queryArg) => ({
				url: `/user/${queryArg.id}`,
				headers: {
					'Accept-Language': queryArg['Accept-Language']
				}
			})
		}),
		patchApiUserById: build.mutation<
			PatchApiUserByIdApiResponse,
			PatchApiUserByIdApiArg
		>({
			query: (queryArg) => ({
				url: `/user/${queryArg.id}`,
				method: 'PATCH',
				body: queryArg.updateUserForm,
				headers: {
					'Accept-Language': queryArg['Accept-Language']
				}
			})
		}),
		getApiUser: build.query<GetApiUserApiResponse, GetApiUserApiArg>({
			query: (queryArg) => ({
				url: `/user`,
				headers: {
					'Accept-Language': queryArg['Accept-Language']
				},
				params: {
					Name: queryArg.name,
					Email: queryArg.email,
					Role: queryArg.role,
					Skip: queryArg.skip,
					Take: queryArg.take
				}
			})
		}),
		postApiUser: build.mutation<PostApiUserApiResponse, PostApiUserApiArg>({
			query: (queryArg) => ({
				url: `/user`,
				method: 'POST',
				body: queryArg.registerForm,
				headers: {
					'Accept-Language': queryArg['Accept-Language']
				}
			})
		}),
		putApiUserByIdPermissions: build.mutation<
			PutApiUserByIdPermissionsApiResponse,
			PutApiUserByIdPermissionsApiArg
		>({
			query: (queryArg) => ({
				url: `/user/${queryArg.id}/permissions`,
				method: 'PUT',
				body: queryArg.updateUserPermissionsForm,
				headers: {
					'Accept-Language': queryArg['Accept-Language']
				}
			})
		}),
		putApiUserByIdPermissionsgroup: build.mutation<
			PutApiUserByIdPermissionsgroupApiResponse,
			PutApiUserByIdPermissionsgroupApiArg
		>({
			query: (queryArg) => ({
				url: `/user/${queryArg.id}/permissionsgroup`,
				method: 'PUT',
				body: queryArg.addPermissionGroupToUserForm,
				headers: {
					'Accept-Language': queryArg['Accept-Language']
				}
			})
		}),
		deleteApiUserByIdPermissionsgroup: build.mutation<
			DeleteApiUserByIdPermissionsgroupApiResponse,
			DeleteApiUserByIdPermissionsgroupApiArg
		>({
			query: (queryArg) => ({
				url: `/user/${queryArg.id}/permissionsgroup`,
				method: 'DELETE',
				body: queryArg.deleteUserPermissionGroupForm,
				headers: {
					'Accept-Language': queryArg['Accept-Language']
				}
			})
		}),
		getApiUserMeProfile: build.query<
			GetApiUserMeProfileApiResponse,
			GetApiUserMeProfileApiArg
		>({
			query: (queryArg) => ({
				url: `/user/me/profile`,
				headers: {
					'Accept-Language': queryArg['Accept-Language']
				}
			})
		}),
		putApiUserMeProfile: build.mutation<
			PutApiUserMeProfileApiResponse,
			PutApiUserMeProfileApiArg
		>({
			query: (queryArg) => ({
				url: `/user/me/profile`,
				method: 'PUT',
				body: queryArg.updateMyProfileCommand,
				headers: {
					'Accept-Language': queryArg['Accept-Language']
				}
			})
		}),
		deleteApiUserMe: build.mutation<
			DeleteApiUserMeApiResponse,
			DeleteApiUserMeApiArg
		>({
			query: (queryArg) => ({
				url: `/user/me`,
				method: 'DELETE',
				headers: {
					'Accept-Language': queryArg['Accept-Language']
				}
			})
		}),
		postApiUsersDevices: build.mutation<
			PostApiUsersDevicesApiResponse,
			PostApiUsersDevicesApiArg
		>({
			query: (queryArg) => ({
				url: `/users/devices`,
				method: 'POST',
				body: queryArg.registerUserDeviceCommand,
				headers: {
					'Accept-Language': queryArg['Accept-Language']
				}
			})
		}),
		getApiZones: build.query<GetApiZonesApiResponse, GetApiZonesApiArg>({
			query: (queryArg) => ({
				url: `/zones`,
				headers: {
					'Accept-Language': queryArg['Accept-Language']
				},
				params: {
					Name: queryArg.name,
					ZoneTypeId: queryArg.zoneTypeId,
					ComplexId: queryArg.complexId,
					Skip: queryArg.skip,
					Take: queryArg.take
				}
			})
		}),
		postApiZones: build.mutation<PostApiZonesApiResponse, PostApiZonesApiArg>({
			query: (queryArg) => ({
				url: `/zones`,
				method: 'POST',
				body: queryArg.createZoneCommand,
				headers: {
					'Accept-Language': queryArg['Accept-Language']
				}
			})
		}),
		getApiZonesById: build.query<
			GetApiZonesByIdApiResponse,
			GetApiZonesByIdApiArg
		>({
			query: (queryArg) => ({
				url: `/zones/${queryArg.id}`,
				headers: {
					'Accept-Language': queryArg['Accept-Language']
				}
			})
		}),
		patchApiZonesById: build.mutation<
			PatchApiZonesByIdApiResponse,
			PatchApiZonesByIdApiArg
		>({
			query: (queryArg) => ({
				url: `/zones/${queryArg.id}`,
				method: 'PATCH',
				body: queryArg.updateZoneCommand,
				headers: {
					'Accept-Language': queryArg['Accept-Language']
				}
			})
		}),
		deleteApiZonesById: build.mutation<
			DeleteApiZonesByIdApiResponse,
			DeleteApiZonesByIdApiArg
		>({
			query: (queryArg) => ({
				url: `/zones/${queryArg.id}`,
				method: 'DELETE',
				headers: {
					'Accept-Language': queryArg['Accept-Language']
				}
			})
		}),
		getApiZonetypes: build.query<
			GetApiZonetypesApiResponse,
			GetApiZonetypesApiArg
		>({
			query: (queryArg) => ({
				url: `/zonetypes`,
				headers: {
					'Accept-Language': queryArg['Accept-Language']
				},
				params: {
					Name: queryArg.name,
					Skip: queryArg.skip,
					Take: queryArg.take
				}
			})
		}),
		postApiZonetypes: build.mutation<
			PostApiZonetypesApiResponse,
			PostApiZonetypesApiArg
		>({
			query: (queryArg) => ({
				url: `/zonetypes`,
				method: 'POST',
				body: queryArg.createZoneTypeCommand,
				headers: {
					'Accept-Language': queryArg['Accept-Language']
				}
			})
		}),
		getApiZonetypesById: build.query<
			GetApiZonetypesByIdApiResponse,
			GetApiZonetypesByIdApiArg
		>({
			query: (queryArg) => ({
				url: `/zonetypes/${queryArg.id}`,
				headers: {
					'Accept-Language': queryArg['Accept-Language']
				}
			})
		}),
		patchApiZonetypesById: build.mutation<
			PatchApiZonetypesByIdApiResponse,
			PatchApiZonetypesByIdApiArg
		>({
			query: (queryArg) => ({
				url: `/zonetypes/${queryArg.id}`,
				method: 'PATCH',
				body: queryArg.updateZoneTypeCommand,
				headers: {
					'Accept-Language': queryArg['Accept-Language']
				}
			})
		}),
		deleteApiZonetypesById: build.mutation<
			DeleteApiZonetypesByIdApiResponse,
			DeleteApiZonetypesByIdApiArg
		>({
			query: (queryArg) => ({
				url: `/zonetypes/${queryArg.id}`,
				method: 'DELETE',
				headers: {
					'Accept-Language': queryArg['Accept-Language']
				}
			})
		})
	}),
	overrideExisting: false
})
export { injectedRtkApi as appApi }
export type GetApiFacilitiesApiResponse =
	/** status 200 OK */ ApiResponseOfIListOfFacilityDto
export type GetApiFacilitiesApiArg = {
	/**   */
	name?: string
	/**   */
	complexId?: number
	/**   */
	skip?: number
	/**   */
	take?: number
	/** Language preference ('en-US', 'ar-AR', 'ku-KU') */
	'Accept-Language'?: string
}
export type PostApiFacilitiesApiResponse = /** status 200 OK */ ApiResponse
export type PostApiFacilitiesApiArg = {
	/** Language preference ('en-US', 'ar-AR', 'ku-KU') */
	'Accept-Language'?: string
	createFacilityCommand: CreateFacilityCommand
}
export type GetApiFacilitiesByIdApiResponse =
	/** status 200 OK */ ApiResponseOfFacilityDto
export type GetApiFacilitiesByIdApiArg = {
	/**   */
	id: number
	/** Language preference ('en-US', 'ar-AR', 'ku-KU') */
	'Accept-Language'?: string
}
export type PatchApiFacilitiesByIdApiResponse = /** status 200 OK */ ApiResponse
export type PatchApiFacilitiesByIdApiArg = {
	/**   */
	id: number
	/** Language preference ('en-US', 'ar-AR', 'ku-KU') */
	'Accept-Language'?: string
	updateFacilityCommand: UpdateFacilityCommand
}
export type DeleteApiFacilitiesByIdApiResponse =
	/** status 200 OK */ ApiResponse
export type DeleteApiFacilitiesByIdApiArg = {
	/**   */
	id: number
	/** Language preference ('en-US', 'ar-AR', 'ku-KU') */
	'Accept-Language'?: string
}
export type GetApiAccountantaccountsApiResponse =
	/** status 200 OK */ ApiResponseOfIListOfAccountDto
export type GetApiAccountantaccountsApiArg = {
	/**   */
	parentAccountId?: string
	/** <ul><li><code>0 AllAccounts</code></li><li><code>1 OnlyMainAccounts</code></li><li><code>2 OnlySubAccounts</code></li><li><code>3 OnlyAccountsWithNoChildren</code></li> </ul> */
	accountTypeFilter?: AccountTypeFilter
	/** <ul><li><code>0 AllAccounts</code></li><li><code>1 EnabledOnly</code></li><li><code>2 DisabledOnly</code></li> </ul> */
	accountStatusFilter?: AccountStatusFilter
	/** <pre>To fetch only first level account, this helps with lazy loading the tree</pre> */
	onlyFirstLevelAccounts?: boolean
	/**   */
	thirdPartyId?: string
	/**   */
	accountNameOrNumber?: string
	/**   */
	accountNumber?: string
	/**   */
	skip?: number
	/**   */
	take?: number
	/** Language preference ('en-US', 'ar-AR', 'ku-KU') */
	'Accept-Language'?: string
}
export type GetApiAccountantaccountsByIdStatementApiResponse =
	/** status 200 OK */ ApiResponseOfAccountStatementDto
export type GetApiAccountantaccountsByIdStatementApiArg = {
	/**   */
	id: string
	/**   */
	fromDate?: string
	/**   */
	toDate?: string
	/**   */
	contractIdOrNumber?: string
	/**   */
	contractIds?: string[]
	/**   */
	unitName?: string
	/**   */
	skip?: number
	/**   */
	take?: number
	/** Language preference ('en-US', 'ar-AR', 'ku-KU') */
	'Accept-Language'?: string
}
export type GetApiAdvertisementsByFileNameApiResponse =
	/** status 200 OK */ ApiResponse
export type GetApiAdvertisementsByFileNameApiArg = {
	/**   */
	fileName: string
	/** Language preference ('en-US', 'ar-AR', 'ku-KU') */
	'Accept-Language'?: string
}
export type GetApiAdvertisementsApiResponse =
	/** status 200 OK */ ApiResponseOfIListOfAdvertisementDto
export type GetApiAdvertisementsApiArg = {
	/**   */
	skip?: number
	/**   */
	take?: number
	/** Language preference ('en-US', 'ar-AR', 'ku-KU') */
	'Accept-Language'?: string
}
export type PostApiAdvertisementsApiResponse = /** status 200 OK */ ApiResponse
export type PostApiAdvertisementsApiArg = {
	/** Language preference ('en-US', 'ar-AR', 'ku-KU') */
	'Accept-Language'?: string
	body: {
		File?: IFormFile
		'Title.En'?: string
		'Title.Ar'?: string
		'Title.Ku'?: string
		'Description.En'?: string
		'Description.Ar'?: string
		'Description.Ku'?: string
		RedirectLink?: string
		PhoneNumber?: string
		EmailAddress?: string
		/** AdvertisementMediaType enum StaticImage : 0, Video : 1 */
		MediaType?: any
		NotBefore?: string
		NotAfter?: string
	}
}
export type PutApiAdvertisementsApiResponse = /** status 200 OK */ ApiResponse
export type PutApiAdvertisementsApiArg = {
	/** Language preference ('en-US', 'ar-AR', 'ku-KU') */
	'Accept-Language'?: string
	updateAdvertisementCommand: UpdateAdvertisementCommand
}
export type DeleteApiAdvertisementsByIdApiResponse =
	/** status 200 OK */ ApiResponse
export type DeleteApiAdvertisementsByIdApiArg = {
	/**   */
	id: string
	/** Language preference ('en-US', 'ar-AR', 'ku-KU') */
	'Accept-Language'?: string
}
export type PostApiAuthApiResponse =
	/** status 200 OK */ ApiResponseOfLoginResponseDto
export type PostApiAuthApiArg = {
	/** Language preference ('en-US', 'ar-AR', 'ku-KU') */
	'Accept-Language'?: string
	loginUserCommand: LoginUserCommand
}
export type PostApiAuthRefreshtokenApiResponse =
	/** status 200 OK */ ApiResponseOfLoginResponseDto
export type PostApiAuthRefreshtokenApiArg = {
	/** Language preference ('en-US', 'ar-AR', 'ku-KU') */
	'Accept-Language'?: string
	refreshTokenCommand: RefreshTokenCommand
}
export type PostApiAuthLogoutApiResponse = /** status 200 OK */ ApiResponse
export type PostApiAuthLogoutApiArg = {
	/** Language preference ('en-US', 'ar-AR', 'ku-KU') */
	'Accept-Language'?: string
	logoutCommand: LogoutCommand
}
export type GetApiBanksApiResponse = /** status 200 OK */ ApiResponse
export type GetApiBanksApiArg = {
	/**   */
	name?: string
	/**   */
	skip?: number
	/**   */
	take?: number
	/** Language preference ('en-US', 'ar-AR', 'ku-KU') */
	'Accept-Language'?: string
}
export type PostApiBanksApiResponse = unknown
export type PostApiBanksApiArg = {
	/** Language preference ('en-US', 'ar-AR', 'ku-KU') */
	'Accept-Language'?: string
	createBankForm: CreateBankForm
}
export type GetApiBanksByIdApiResponse = unknown
export type GetApiBanksByIdApiArg = {
	/**   */
	id: number
	/** Language preference ('en-US', 'ar-AR', 'ku-KU') */
	'Accept-Language'?: string
}
export type PatchApiBanksByIdApiResponse = unknown
export type PatchApiBanksByIdApiArg = {
	/**   */
	id: number
	/** Language preference ('en-US', 'ar-AR', 'ku-KU') */
	'Accept-Language'?: string
	updateBankForm: UpdateBankForm
}
export type GetApiBlocksApiResponse = unknown
export type GetApiBlocksApiArg = {
	/**   */
	name?: string
	/**   */
	statusId?: number
	/**   */
	zoneId?: number
	/**   */
	skip?: number
	/**   */
	take?: number
	/** Language preference ('en-US', 'ar-AR', 'ku-KU') */
	'Accept-Language'?: string
}
export type PostApiBlocksApiResponse = unknown
export type PostApiBlocksApiArg = {
	/** Language preference ('en-US', 'ar-AR', 'ku-KU') */
	'Accept-Language'?: string
	createBlockForm: CreateBlockForm
}
export type GetApiBlocksByIdApiResponse = unknown
export type GetApiBlocksByIdApiArg = {
	/**   */
	id: number
	/** Language preference ('en-US', 'ar-AR', 'ku-KU') */
	'Accept-Language'?: string
}
export type PatchApiBlocksByIdApiResponse = unknown
export type PatchApiBlocksByIdApiArg = {
	/**   */
	id: number
	/** Language preference ('en-US', 'ar-AR', 'ku-KU') */
	'Accept-Language'?: string
	updateBlockForm: UpdateBlockForm
}
export type DeleteApiBlocksByIdApiResponse = unknown
export type DeleteApiBlocksByIdApiArg = {
	/**   */
	id: number
	/** Language preference ('en-US', 'ar-AR', 'ku-KU') */
	'Accept-Language'?: string
	deleteBlockForm: DeleteBlockForm
}
export type GetApiBlockstatusesApiResponse =
	/** status 200 OK */ ApiResponseOfIListOfBlockStatusDto
export type GetApiBlockstatusesApiArg = {
	/**   */
	name?: string
	/**   */
	skip?: number
	/**   */
	take?: number
	/** Language preference ('en-US', 'ar-AR', 'ku-KU') */
	'Accept-Language'?: string
}
export type PostApiBlockstatusesApiResponse =
	/** status 200 OK */ ApiResponseOfBlockStatusDto
export type PostApiBlockstatusesApiArg = {
	/** Language preference ('en-US', 'ar-AR', 'ku-KU') */
	'Accept-Language'?: string
	createBlockStatusCommand: CreateBlockStatusCommand
}
export type PatchApiBlockstatusesByIdApiResponse =
	/** status 200 OK */ ApiResponseOfBlockStatusDto
export type PatchApiBlockstatusesByIdApiArg = {
	/**   */
	id: number
	/** Language preference ('en-US', 'ar-AR', 'ku-KU') */
	'Accept-Language'?: string
	updateBlockStatusCommand: UpdateBlockStatusCommand
}
export type DeleteApiBlockstatusesByIdApiResponse =
	/** status 200 OK */ ApiResponse
export type DeleteApiBlockstatusesByIdApiArg = {
	/**   */
	id: number
	/** Language preference ('en-US', 'ar-AR', 'ku-KU') */
	'Accept-Language'?: string
}
export type GetApiComplexByIdApiResponse =
	/** status 200 OK */ ApiResponseOfComplexInfoDto
export type GetApiComplexByIdApiArg = {
	/**   */
	id: number
	/** Language preference ('en-US', 'ar-AR', 'ku-KU') */
	'Accept-Language'?: string
}
export type GetApiComplexByIdHomeApiResponse =
	/** status 200 OK */ ApiResponseOfComplexHomeDto
export type GetApiComplexByIdHomeApiArg = {
	/**   */
	id: number
	/** Language preference ('en-US', 'ar-AR', 'ku-KU') */
	'Accept-Language'?: string
}
export type GetApiComplexSummaryApiResponse =
	/** status 200 OK */ ApiResponseOfIListOfGenericItem
export type GetApiComplexSummaryApiArg = {
	/** Language preference ('en-US', 'ar-AR', 'ku-KU') */
	'Accept-Language'?: string
}
export type PutApiComplexApiResponse = /** status 200 OK */ ApiResponse
export type PutApiComplexApiArg = {
	/** Language preference ('en-US', 'ar-AR', 'ku-KU') */
	'Accept-Language'?: string
	updateComplexInfoCommand: UpdateComplexInfoCommand
}
export type GetApiContractsStatsApiResponse = /** status 200 OK */ ApiResponse
export type GetApiContractsStatsApiArg = {
	/**   */
	contractId?: number
	/**   */
	contractNumber?: string
	/**   */
	unitName?: string
	/**   */
	customerName?: string
	/**   */
	dateBefore?: string
	/**   */
	dateAfter?: string
	/** <ul><li><code>1 Contract</code></li><li><code>2 Reservation</code></li> </ul> */
	formType?: ContractFormType
	/**   */
	skip?: number
	/**   */
	take?: number
	/** Language preference ('en-US', 'ar-AR', 'ku-KU') */
	'Accept-Language'?: string
}
export type GetApiContractsApiResponse =
	/** status 200 OK */ ApiResponseOfIListOfContractSmallDto
export type GetApiContractsApiArg = {
	/**   */
	contractId?: number
	/** <ul><li><code>2 Installment</code></li><li><code>5 Gift</code></li><li><code>6 VariableInstallment</code></li> </ul> */
	paymentType?: any
	/** <ul><li><code>1 New</code></li><li><code>2 Approved</code></li><li><code>5 Rejected</code></li> </ul> */
	status?: any
	/**   */
	unitName?: string
	/**   */
	unitId?: string
	/**   */
	customerName?: string
	/** <ul><li><code>1 Contract</code></li><li><code>2 Reservation</code></li> </ul> */
	formType?: any
	/**   */
	customerPhoneNumber?: string
	/** <pre>This property searched the unit name, contract any customer full name and contract any customer phone number</pre> */
	searchTerm?: string
	/**   */
	skip?: number
	/**   */
	take?: number
	/** Language preference ('en-US', 'ar-AR', 'ku-KU') */
	'Accept-Language'?: string
}
export type PostApiContractsApiResponse = /** status 200 OK */ ApiResponse
export type PostApiContractsApiArg = {
	/** Language preference ('en-US', 'ar-AR', 'ku-KU') */
	'Accept-Language'?: string
	createContractCommand: CreateContractCommand
}
export type GetApiContractsMeApiResponse =
	/** status 200 OK */ ApiResponseOfIListOfContractSmallDto
export type GetApiContractsMeApiArg = {
	/** Language preference ('en-US', 'ar-AR', 'ku-KU') */
	'Accept-Language'?: string
}
export type GetApiContractsByIdApiResponse =
	/** status 200 OK */ ApiResponseOfContractDto
export type GetApiContractsByIdApiArg = {
	/**   */
	id: number
	/** Language preference ('en-US', 'ar-AR', 'ku-KU') */
	'Accept-Language'?: string
}
export type PatchApiContractsByIdApiResponse = /** status 200 OK */ ApiResponse
export type PatchApiContractsByIdApiArg = {
	/**   */
	id: number
	/** Language preference ('en-US', 'ar-AR', 'ku-KU') */
	'Accept-Language'?: string
	updateContractCommand: UpdateContractCommand
}
export type PostApiContractsByIdConvertToContractApiResponse =
	/** status 200 OK */ ApiResponse
export type PostApiContractsByIdConvertToContractApiArg = {
	/**   */
	id: number
	/** Language preference ('en-US', 'ar-AR', 'ku-KU') */
	'Accept-Language'?: string
	convertApplicationToContractCommand: ConvertApplicationToContractCommand
}
export type PutApiContractsByIdAddsignedcopyApiResponse =
	/** status 200 OK */ ApiResponse
export type PutApiContractsByIdAddsignedcopyApiArg = {
	/**   */
	id: number
	/** Language preference ('en-US', 'ar-AR', 'ku-KU') */
	'Accept-Language'?: string
	addContractSignedCopyForm: AddContractSignedCopyForm
}
export type PutApiContractsByIdStatusApiResponse =
	/** status 200 OK */ ApiResponse
export type PutApiContractsByIdStatusApiArg = {
	/**   */
	id: number
	/** Language preference ('en-US', 'ar-AR', 'ku-KU') */
	'Accept-Language'?: string
	changeContractStatusForm: ChangeContractStatusForm
}
export type PostApiContractsAttachmentApiResponse =
	/** status 200 OK */ AttachmentMinimalDto2
export type PostApiContractsAttachmentApiArg = {
	/** Language preference ('en-US', 'ar-AR', 'ku-KU') */
	'Accept-Language'?: string
	body: {
		file?: IFormFile
	}
}
export type PostApiContractsettingsApiResponse =
	/** status 200 OK */ ApiResponseOfContractSettingDto
export type PostApiContractsettingsApiArg = {
	/** Language preference ('en-US', 'ar-AR', 'ku-KU') */
	'Accept-Language'?: string
	createContractSettingCommand: CreateContractSettingCommand
}
export type GetApiContractsettingsApiResponse =
	/** status 200 OK */ ApiResponseOfListOfContractSettingDto
export type GetApiContractsettingsApiArg = {
	/**   */
	name?: string
	/**   */
	skip?: number
	/**   */
	take?: number
	/** Language preference ('en-US', 'ar-AR', 'ku-KU') */
	'Accept-Language'?: string
}
export type PatchApiContractsettingsByIdApiResponse =
	/** status 200 OK */ ApiResponseOfContractSettingDto
export type PatchApiContractsettingsByIdApiArg = {
	/**   */
	id: number
	/** Language preference ('en-US', 'ar-AR', 'ku-KU') */
	'Accept-Language'?: string
	updateContractSettingCommand: UpdateContractSettingCommand
}
export type GetApiContractsettingsByIdApiResponse =
	/** status 200 OK */ ApiResponseOfContractSettingDto
export type GetApiContractsettingsByIdApiArg = {
	/**   */
	id: number
	/** Language preference ('en-US', 'ar-AR', 'ku-KU') */
	'Accept-Language'?: string
}
export type GetApiCustomersApiResponse =
	/** status 200 OK */ ApiResponseOfIListOfCustomerDto
export type GetApiCustomersApiArg = {
	/**   */
	phoneNumber?: string
	/**   */
	customerName?: string
	/**   */
	skip?: number
	/**   */
	take?: number
	/** Language preference ('en-US', 'ar-AR', 'ku-KU') */
	'Accept-Language'?: string
}
export type GetApiCustomersByIdApiResponse =
	/** status 200 OK */ ApiResponseOfCustomerDto
export type GetApiCustomersByIdApiArg = {
	/**   */
	id: number
	/** Language preference ('en-US', 'ar-AR', 'ku-KU') */
	'Accept-Language'?: string
}
export type PutApiCustomersByIdApiResponse = /** status 200 OK */ ApiResponse
export type PutApiCustomersByIdApiArg = {
	/**   */
	id: number
	/** Language preference ('en-US', 'ar-AR', 'ku-KU') */
	'Accept-Language'?: string
	updateCustomerCommand: UpdateCustomerCommand
}
export type PostApiCustomersRegisterApiResponse =
	/** status 200 OK */ ApiResponse
export type PostApiCustomersRegisterApiArg = {
	/** Language preference ('en-US', 'ar-AR', 'ku-KU') */
	'Accept-Language'?: string
	registerCustomerCommand: RegisterCustomerCommand
}
export type PostApiCustomersConfirmRegistrationApiResponse =
	/** status 200 OK */ ApiResponse
export type PostApiCustomersConfirmRegistrationApiArg = {
	/** Language preference ('en-US', 'ar-AR', 'ku-KU') */
	'Accept-Language'?: string
	confirmMyCustomerAccountRegistrationCommand: ConfirmMyCustomerAccountRegistrationCommand
}
export type PostApiCustomersLoginByOtpApiResponse =
	/** status 200 OK */ ApiResponseOfLoginResponseDto
export type PostApiCustomersLoginByOtpApiArg = {
	/** Language preference ('en-US', 'ar-AR', 'ku-KU') */
	'Accept-Language'?: string
	loginToMyCustomerAccountByOtpCommand: LoginToMyCustomerAccountByOtpCommand
}
export type GetApiCustomersMeAttachmentsApiResponse =
	/** status 200 OK */ AttachmentSummary[]
export type GetApiCustomersMeAttachmentsApiArg = {
	/** Language preference ('en-US', 'ar-AR', 'ku-KU') */
	'Accept-Language'?: string
}
export type PutApiCustomersMeAttachmentsApiResponse =
	/** status 200 OK */ ApiResponse
export type PutApiCustomersMeAttachmentsApiArg = {
	/** Language preference ('en-US', 'ar-AR', 'ku-KU') */
	'Accept-Language'?: string
	body: {
		File?: IFormFile
		AttachmentTemplateId?: string
	}
}
export type DeleteApiCustomersMeAttachmentsByIdApiResponse =
	/** status 200 OK */ ApiResponse
export type DeleteApiCustomersMeAttachmentsByIdApiArg = {
	/**   */
	id: number
	/** Language preference ('en-US', 'ar-AR', 'ku-KU') */
	'Accept-Language'?: string
}
export type GetApiCustomersByIdAttachmentsApiResponse =
	/** status 200 OK */ AttachmentSummary[]
export type GetApiCustomersByIdAttachmentsApiArg = {
	/**   */
	id: number
	/** Language preference ('en-US', 'ar-AR', 'ku-KU') */
	'Accept-Language'?: string
}
export type GetApiFaqApiResponse =
	/** status 200 OK */ ApiResponseOfIListOfFaqDto
export type GetApiFaqApiArg = {
	/** Language preference ('en-US', 'ar-AR', 'ku-KU') */
	'Accept-Language'?: string
}
export type PostApiFaqApiResponse = /** status 200 OK */ ApiResponse
export type PostApiFaqApiArg = {
	/** Language preference ('en-US', 'ar-AR', 'ku-KU') */
	'Accept-Language'?: string
	createFaqCommand: CreateFaqCommand
}
export type PutApiFaqApiResponse = /** status 200 OK */ ApiResponse
export type PutApiFaqApiArg = {
	/** Language preference ('en-US', 'ar-AR', 'ku-KU') */
	'Accept-Language'?: string
	updateFaqCommand: UpdateFaqCommand
}
export type GetApiFaqSummaryApiResponse =
	/** status 200 OK */ ApiResponseOfIListOfFaqSummaryDto
export type GetApiFaqSummaryApiArg = {
	/** Language preference ('en-US', 'ar-AR', 'ku-KU') */
	'Accept-Language'?: string
}
export type DeleteApiFaqByIdApiResponse = /** status 200 OK */ ApiResponse
export type DeleteApiFaqByIdApiArg = {
	/**   */
	id: string
	/** Language preference ('en-US', 'ar-AR', 'ku-KU') */
	'Accept-Language'?: string
}
export type GetApiFilesByContainerNameAndFileNameApiResponse =
	/** status 200 OK */ ApiResponse
export type GetApiFilesByContainerNameAndFileNameApiArg = {
	/**   */
	containerName: string
	/**   */
	fileName: string
	/** Language preference ('en-US', 'ar-AR', 'ku-KU') */
	'Accept-Language'?: string
}
export type PostApiJournalsApiResponse =
	/** status 200 OK */ ApiResponseOfJournalDto
export type PostApiJournalsApiArg = {
	/** Language preference ('en-US', 'ar-AR', 'ku-KU') */
	'Accept-Language'?: string
	createJournalCommand: CreateJournalCommand
}
export type GetApiJournalsApiResponse =
	/** status 200 OK */ ApiResponseOfIReadOnlyListOfJournalSummaryDto
export type GetApiJournalsApiArg = {
	/**   */
	accountId?: string
	/**   */
	fromDate?: string
	/**   */
	toDate?: string
	/** <ul><li><code>0 Payable</code></li><li><code>1 Receivable</code></li><li><code>2 AccountantEnty</code></li><li><code>3 SalesJournal</code></li><li><code>4 PurchaseJournal</code></li> </ul> */
	journalTypes?: JournalType[]
	/**   */
	contractNumber?: string
	/**   */
	invoiceNumber?: string
	/**   */
	skip?: number
	/**   */
	take?: number
	/** Language preference ('en-US', 'ar-AR', 'ku-KU') */
	'Accept-Language'?: string
}
export type PutApiJournalsApiResponse = /** status 200 OK */ ApiResponse
export type PutApiJournalsApiArg = {
	/** Language preference ('en-US', 'ar-AR', 'ku-KU') */
	'Accept-Language'?: string
	updateJournalCommand: UpdateJournalCommand
}
export type GetApiJournalsByJournalIdApiResponse =
	/** status 200 OK */ JournalDto2
export type GetApiJournalsByJournalIdApiArg = {
	/**   */
	journalId: string
	/**   */
	includeChangesHistory?: boolean
	/** Language preference ('en-US', 'ar-AR', 'ku-KU') */
	'Accept-Language'?: string
}
export type DeleteApiJournalsByJournalIdApiResponse =
	/** status 200 OK */ ApiResponse
export type DeleteApiJournalsByJournalIdApiArg = {
	/**   */
	journalId: string
	/** Language preference ('en-US', 'ar-AR', 'ku-KU') */
	'Accept-Language'?: string
}
export type GetApiPaymenttemplateApiResponse = /** status 200 OK */ ApiResponse
export type GetApiPaymenttemplateApiArg = {
	/**   */
	name?: string
	/**   */
	unitId?: number
	/** <ul><li><code>2 Installment</code></li><li><code>5 Gift</code></li><li><code>6 VariableInstallment</code></li> </ul> */
	paymentType?: any
	/**   */
	skip?: number
	/**   */
	take?: number
	/** Language preference ('en-US', 'ar-AR', 'ku-KU') */
	'Accept-Language'?: string
}
export type PostApiPaymenttemplateApiResponse = /** status 200 OK */ ApiResponse
export type PostApiPaymenttemplateApiArg = {
	/** Language preference ('en-US', 'ar-AR', 'ku-KU') */
	'Accept-Language'?: string
	createPaymentTemplateCommand: CreatePaymentTemplateCommand
}
export type GetApiPaymenttemplateByIdApiResponse =
	/** status 200 OK */ ApiResponse
export type GetApiPaymenttemplateByIdApiArg = {
	/**   */
	id: number
	/** Language preference ('en-US', 'ar-AR', 'ku-KU') */
	'Accept-Language'?: string
}
export type PatchApiPaymenttemplateByIdApiResponse =
	/** status 200 OK */ ApiResponse
export type PatchApiPaymenttemplateByIdApiArg = {
	/**   */
	id: number
	/** Language preference ('en-US', 'ar-AR', 'ku-KU') */
	'Accept-Language'?: string
	updatePaymentTemplateCommand: UpdatePaymentTemplateCommand
}
export type DeleteApiPaymenttemplateByIdApiResponse =
	/** status 200 OK */ ApiResponse
export type DeleteApiPaymenttemplateByIdApiArg = {
	/**   */
	id: number
	/** Language preference ('en-US', 'ar-AR', 'ku-KU') */
	'Accept-Language'?: string
}
export type PatchApiPermissionByIdApiResponse = unknown
export type PatchApiPermissionByIdApiArg = {
	/**   */
	id: number
	/** Language preference ('en-US', 'ar-AR', 'ku-KU') */
	'Accept-Language'?: string
	updatePermissionForm: UpdatePermissionForm
}
export type GetApiPermissionApiResponse = /** status 200 OK */ ApiResponse
export type GetApiPermissionApiArg = {
	/**   */
	userDefinedName?: string
	/**   */
	skip?: number
	/**   */
	take?: number
	/** Language preference ('en-US', 'ar-AR', 'ku-KU') */
	'Accept-Language'?: string
}
export type GetApiPermissiongroupApiResponse = unknown
export type GetApiPermissiongroupApiArg = {
	/**   */
	name?: string
	/**   */
	skip?: number
	/**   */
	take?: number
	/** Language preference ('en-US', 'ar-AR', 'ku-KU') */
	'Accept-Language'?: string
}
export type PostApiPermissiongroupApiResponse = unknown
export type PostApiPermissiongroupApiArg = {
	/** Language preference ('en-US', 'ar-AR', 'ku-KU') */
	'Accept-Language'?: string
	createPermissionGroupForm: CreatePermissionGroupForm
}
export type GetApiPermissiongroupByIdApiResponse = unknown
export type GetApiPermissiongroupByIdApiArg = {
	/**   */
	id: number
	/** Language preference ('en-US', 'ar-AR', 'ku-KU') */
	'Accept-Language'?: string
}
export type PatchApiPermissiongroupByIdApiResponse = unknown
export type PatchApiPermissiongroupByIdApiArg = {
	/**   */
	id: number
	/** Language preference ('en-US', 'ar-AR', 'ku-KU') */
	'Accept-Language'?: string
	updatePermissionGroupForm: UpdatePermissionGroupForm
}
export type DeleteApiPermissiongroupByIdApiResponse = unknown
export type DeleteApiPermissiongroupByIdApiArg = {
	/**   */
	id: number
	/** Language preference ('en-US', 'ar-AR', 'ku-KU') */
	'Accept-Language'?: string
}
export type PatchApiPermissiongroupByIdPermissionsApiResponse = unknown
export type PatchApiPermissiongroupByIdPermissionsApiArg = {
	/**   */
	id: number
	/** Language preference ('en-US', 'ar-AR', 'ku-KU') */
	'Accept-Language'?: string
	updateGroupPermissionsForm: UpdateGroupPermissionsForm
}
export type GetApiReportByContractIdApiResponse =
	/** status 200 OK */ ApiResponse
export type GetApiReportByContractIdApiArg = {
	/**   */
	contractId: number
	/** Language preference ('en-US', 'ar-AR', 'ku-KU') */
	'Accept-Language'?: string
}
export type GetApiReportUnitsReportApiResponse =
	/** status 200 OK */ UnitReportDto[]
export type GetApiReportUnitsReportApiArg = {
	/**   */
	unitId?: number
	/**   */
	contractId?: number
	/**   */
	blockId?: number
	/**   */
	zoneId?: number
	/**   */
	fromDate?: string
	/**   */
	toDate?: string
	/** <ul><li><code>1 Contract</code></li><li><code>2 Reservation</code></li> </ul> */
	formType?: ContractFormType
	/**   */
	skip?: number
	/**   */
	take?: number
	/** Language preference ('en-US', 'ar-AR', 'ku-KU') */
	'Accept-Language'?: string
}
export type GetApiReportApplicationsByContractIdApiResponse =
	/** status 200 OK */ ApiResponse
export type GetApiReportApplicationsByContractIdApiArg = {
	/**   */
	contractId: number
	/** Language preference ('en-US', 'ar-AR', 'ku-KU') */
	'Accept-Language'?: string
}
export type GetApiReportPaymentsApiResponse = /** status 200 OK */ ApiResponse
export type GetApiReportPaymentsApiArg = {
	/**   */
	fromDate?: string
	/**   */
	toDate?: string
	/**   */
	contractId?: number
	/**   */
	receiptNumber?: string
	/**   */
	skip?: number
	/**   */
	take?: number
	/** Language preference ('en-US', 'ar-AR', 'ku-KU') */
	'Accept-Language'?: string
}
export type GetApiReportJournalByJournalIdApiResponse =
	/** status 200 OK */ ApiResponse
export type GetApiReportJournalByJournalIdApiArg = {
	/**   */
	journalId: string
	/** Language preference ('en-US', 'ar-AR', 'ku-KU') */
	'Accept-Language'?: string
}
export type GetApiServicetypesApiResponse = unknown
export type GetApiServicetypesApiArg = {
	/**   */
	name?: string
	/**   */
	skip?: number
	/**   */
	take?: number
	/** Language preference ('en-US', 'ar-AR', 'ku-KU') */
	'Accept-Language'?: string
}
export type PostApiServicetypesApiResponse = unknown
export type PostApiServicetypesApiArg = {
	/** Language preference ('en-US', 'ar-AR', 'ku-KU') */
	'Accept-Language'?: string
	createServiceTypeForm: CreateServiceTypeForm
}
export type GetApiServicetypesByIdApiResponse =
	/** status 200 OK */ ApiResponseOfServiceTypeDto
export type GetApiServicetypesByIdApiArg = {
	/**   */
	id: number
	/** Language preference ('en-US', 'ar-AR', 'ku-KU') */
	'Accept-Language'?: string
}
export type PatchApiServicetypesByIdApiResponse = unknown
export type PatchApiServicetypesByIdApiArg = {
	/**   */
	id: number
	/** Language preference ('en-US', 'ar-AR', 'ku-KU') */
	'Accept-Language'?: string
	updateServiceTypeForm: UpdateServiceTypeForm
}
export type DeleteApiServicetypesByIdApiResponse = unknown
export type DeleteApiServicetypesByIdApiArg = {
	/**   */
	id: number
	/** Language preference ('en-US', 'ar-AR', 'ku-KU') */
	'Accept-Language'?: string
}
export type GetApiSettingsApiResponse =
	/** status 200 OK */ ApplicationSettingsDto
export type GetApiSettingsApiArg = {
	/** Language preference ('en-US', 'ar-AR', 'ku-KU') */
	'Accept-Language'?: string
}
export type GetApiTermsandconditionsDownloadApiResponse =
	/** status 200 OK */ ApiResponse
export type GetApiTermsandconditionsDownloadApiArg = {
	/** Language preference ('en-US', 'ar-AR', 'ku-KU') */
	'Accept-Language'?: string
}
export type GetApiTermsandconditionsApiResponse =
	/** status 200 OK */ TermsAndConditionsDto
export type GetApiTermsandconditionsApiArg = {
	/** Language preference ('en-US', 'ar-AR', 'ku-KU') */
	'Accept-Language'?: string
}
export type GetApiUnitsApiResponse = /** status 200 OK */ ApiResponse
export type GetApiUnitsApiArg = {
	/**   */
	name?: string
	/** <ul><li><code>1 Available</code></li><li><code>2 Reserved</code></li><li><code>3 Sold</code></li> </ul> */
	status?: any
	/**   */
	priority?: number
	/**   */
	blockId?: number
	/**   */
	zoneId?: number
	/**   */
	skip?: number
	/**   */
	take?: number
	/** Language preference ('en-US', 'ar-AR', 'ku-KU') */
	'Accept-Language'?: string
}
export type PostApiUnitsApiResponse = /** status 200 OK */ ApiResponse
export type PostApiUnitsApiArg = {
	/** Language preference ('en-US', 'ar-AR', 'ku-KU') */
	'Accept-Language'?: string
	createUnitCommand: CreateUnitCommand
}
export type GetApiUnitsMeApiResponse =
	/** status 200 OK */ ApiResponseOfIListOfUnitMinimalDto
export type GetApiUnitsMeApiArg = {
	/** Language preference ('en-US', 'ar-AR', 'ku-KU') */
	'Accept-Language'?: string
}
export type GetApiUnitsByIdApiResponse = /** status 200 OK */ ApiResponse
export type GetApiUnitsByIdApiArg = {
	/**   */
	id: number
	/** Language preference ('en-US', 'ar-AR', 'ku-KU') */
	'Accept-Language'?: string
}
export type PatchApiUnitsByIdApiResponse = /** status 200 OK */ ApiResponse
export type PatchApiUnitsByIdApiArg = {
	/**   */
	id: number
	/** Language preference ('en-US', 'ar-AR', 'ku-KU') */
	'Accept-Language'?: string
	updateUnitCommand: UpdateUnitCommand
}
export type DeleteApiUnitsByIdApiResponse = /** status 200 OK */ ApiResponse
export type DeleteApiUnitsByIdApiArg = {
	/**   */
	id: number
	/** Language preference ('en-US', 'ar-AR', 'ku-KU') */
	'Accept-Language'?: string
}
export type GetApiUnitsGalleryByGalleryItemIdDownloadApiResponse =
	/** status 200 OK */ ApiResponse
export type GetApiUnitsGalleryByGalleryItemIdDownloadApiArg = {
	/**   */
	galleryItemId: string
	/** Language preference ('en-US', 'ar-AR', 'ku-KU') */
	'Accept-Language'?: string
}
export type GetApiUnitsByUnitIdProgressMeDownloadAndFileIdApiResponse =
	/** status 200 OK */ ApiResponse
export type GetApiUnitsByUnitIdProgressMeDownloadAndFileIdApiArg = {
	/**   */
	unitId: number
	/**   */
	fileId: string
	/** Language preference ('en-US', 'ar-AR', 'ku-KU') */
	'Accept-Language'?: string
}
export type GetApiUnitsByUnitIdMePaymentsApiResponse =
	/** status 200 OK */ ApiResponseOfIListOfPaymentDto
export type GetApiUnitsByUnitIdMePaymentsApiArg = {
	/**   */
	unitId: number
	/** Language preference ('en-US', 'ar-AR', 'ku-KU') */
	'Accept-Language'?: string
}
export type GetApiUnitsProgressMeApiResponse =
	/** status 200 OK */ ApiResponseOfIListOfUnitProgressDetailsDto
export type GetApiUnitsProgressMeApiArg = {
	/**   */
	unitId?: number
	/** Language preference ('en-US', 'ar-AR', 'ku-KU') */
	'Accept-Language'?: string
}
export type GetApiUnitsProgressApiResponse =
	/** status 200 OK */ ApiResponseOfIListOfUnitProgressDto
export type GetApiUnitsProgressApiArg = {
	/**   */
	unitId?: number
	/** Language preference ('en-US', 'ar-AR', 'ku-KU') */
	'Accept-Language'?: string
}
export type PostApiUnitsProgressApiResponse = /** status 200 OK */ ApiResponse
export type PostApiUnitsProgressApiArg = {
	/** Language preference ('en-US', 'ar-AR', 'ku-KU') */
	'Accept-Language'?: string
	body: {
		ImageFile?: IFormFile
		'Title.En'?: string
		'Title.Ar'?: string
		'Title.Ku'?: string
		'Description.En'?: string
		'Description.Ar'?: string
		'Description.Ku'?: string
		/**   */
		UnitId?: number
	}
}
export type PutApiUnitsProgressApiResponse = /** status 200 OK */ ApiResponse
export type PutApiUnitsProgressApiArg = {
	/** Language preference ('en-US', 'ar-AR', 'ku-KU') */
	'Accept-Language'?: string
	updateUnitProgressCommand: UpdateUnitProgressCommand
}
export type DeleteApiUnitsProgressByIdApiResponse =
	/** status 200 OK */ ApiResponse
export type DeleteApiUnitsProgressByIdApiArg = {
	/**   */
	id: string
	/** Language preference ('en-US', 'ar-AR', 'ku-KU') */
	'Accept-Language'?: string
}
export type GetApiUserByIdApiResponse = /** status 200 OK */ ApiResponse
export type GetApiUserByIdApiArg = {
	/**   */
	id: number
	/** Language preference ('en-US', 'ar-AR', 'ku-KU') */
	'Accept-Language'?: string
}
export type PatchApiUserByIdApiResponse = /** status 200 OK */ ApiResponse
export type PatchApiUserByIdApiArg = {
	/**   */
	id: number
	/** Language preference ('en-US', 'ar-AR', 'ku-KU') */
	'Accept-Language'?: string
	updateUserForm: UpdateUserForm
}
export type GetApiUserApiResponse = /** status 200 OK */ ApiResponse
export type GetApiUserApiArg = {
	/**   */
	name?: string
	/**   */
	email?: string
	/** <ul><li><code>1 Admin</code></li> </ul> */
	role?: any
	/**   */
	skip?: number
	/**   */
	take?: number
	/** Language preference ('en-US', 'ar-AR', 'ku-KU') */
	'Accept-Language'?: string
}
export type PostApiUserApiResponse = /** status 200 OK */ ApiResponse
export type PostApiUserApiArg = {
	/** Language preference ('en-US', 'ar-AR', 'ku-KU') */
	'Accept-Language'?: string
	registerForm: RegisterForm
}
export type PutApiUserByIdPermissionsApiResponse =
	/** status 200 OK */ ApiResponse
export type PutApiUserByIdPermissionsApiArg = {
	/**   */
	id: number
	/** Language preference ('en-US', 'ar-AR', 'ku-KU') */
	'Accept-Language'?: string
	updateUserPermissionsForm: UpdateUserPermissionsForm
}
export type PutApiUserByIdPermissionsgroupApiResponse =
	/** status 200 OK */ ApiResponse
export type PutApiUserByIdPermissionsgroupApiArg = {
	/**   */
	id: number
	/** Language preference ('en-US', 'ar-AR', 'ku-KU') */
	'Accept-Language'?: string
	addPermissionGroupToUserForm: AddPermissionGroupToUserForm
}
export type DeleteApiUserByIdPermissionsgroupApiResponse =
	/** status 200 OK */ ApiResponse
export type DeleteApiUserByIdPermissionsgroupApiArg = {
	/**   */
	id: number
	/** Language preference ('en-US', 'ar-AR', 'ku-KU') */
	'Accept-Language'?: string
	deleteUserPermissionGroupForm: DeleteUserPermissionGroupForm
}
export type GetApiUserMeProfileApiResponse =
	/** status 200 OK */ ApiResponseOfProfileDto
export type GetApiUserMeProfileApiArg = {
	/** Language preference ('en-US', 'ar-AR', 'ku-KU') */
	'Accept-Language'?: string
}
export type PutApiUserMeProfileApiResponse = /** status 200 OK */ ApiResponse
export type PutApiUserMeProfileApiArg = {
	/** Language preference ('en-US', 'ar-AR', 'ku-KU') */
	'Accept-Language'?: string
	updateMyProfileCommand: UpdateMyProfileCommand
}
export type DeleteApiUserMeApiResponse = /** status 200 OK */ ApiResponse
export type DeleteApiUserMeApiArg = {
	/** Language preference ('en-US', 'ar-AR', 'ku-KU') */
	'Accept-Language'?: string
}
export type PostApiUsersDevicesApiResponse = /** status 200 OK */ ApiResponse
export type PostApiUsersDevicesApiArg = {
	/** Language preference ('en-US', 'ar-AR', 'ku-KU') */
	'Accept-Language'?: string
	registerUserDeviceCommand: RegisterUserDeviceCommand
}
export type GetApiZonesApiResponse =
	/** status 200 OK */ ApiResponseOfListOfZoneDto
export type GetApiZonesApiArg = {
	/**   */
	name?: string
	/**   */
	zoneTypeId?: number
	/**   */
	complexId?: number
	/**   */
	skip?: number
	/**   */
	take?: number
	/** Language preference ('en-US', 'ar-AR', 'ku-KU') */
	'Accept-Language'?: string
}
export type PostApiZonesApiResponse = /** status 200 OK */ ApiResponseOfZoneDto
export type PostApiZonesApiArg = {
	/** Language preference ('en-US', 'ar-AR', 'ku-KU') */
	'Accept-Language'?: string
	createZoneCommand: CreateZoneCommand
}
export type GetApiZonesByIdApiResponse =
	/** status 200 OK */ ApiResponseOfZoneDto
export type GetApiZonesByIdApiArg = {
	/**   */
	id: number
	/** Language preference ('en-US', 'ar-AR', 'ku-KU') */
	'Accept-Language'?: string
}
export type PatchApiZonesByIdApiResponse =
	/** status 200 OK */ ApiResponseOfZoneDto
export type PatchApiZonesByIdApiArg = {
	/**   */
	id: number
	/** Language preference ('en-US', 'ar-AR', 'ku-KU') */
	'Accept-Language'?: string
	updateZoneCommand: UpdateZoneCommand
}
export type DeleteApiZonesByIdApiResponse = /** status 200 OK */ ApiResponse
export type DeleteApiZonesByIdApiArg = {
	/**   */
	id: number
	/** Language preference ('en-US', 'ar-AR', 'ku-KU') */
	'Accept-Language'?: string
}
export type GetApiZonetypesApiResponse =
	/** status 200 OK */ ApiResponseOfListOfZoneTypeDto
export type GetApiZonetypesApiArg = {
	/**   */
	name?: string
	/**   */
	skip?: number
	/**   */
	take?: number
	/** Language preference ('en-US', 'ar-AR', 'ku-KU') */
	'Accept-Language'?: string
}
export type PostApiZonetypesApiResponse =
	/** status 200 OK */ ApiResponseOfZoneTypeDto
export type PostApiZonetypesApiArg = {
	/** Language preference ('en-US', 'ar-AR', 'ku-KU') */
	'Accept-Language'?: string
	createZoneTypeCommand: CreateZoneTypeCommand
}
export type GetApiZonetypesByIdApiResponse =
	/** status 200 OK */ ApiResponseOfZoneTypeDto
export type GetApiZonetypesByIdApiArg = {
	/**   */
	id: number
	/** Language preference ('en-US', 'ar-AR', 'ku-KU') */
	'Accept-Language'?: string
}
export type PatchApiZonetypesByIdApiResponse =
	/** status 200 OK */ ApiResponseOfZoneTypeDto
export type PatchApiZonetypesByIdApiArg = {
	/**   */
	id: number
	/** Language preference ('en-US', 'ar-AR', 'ku-KU') */
	'Accept-Language'?: string
	updateZoneTypeCommand: UpdateZoneTypeCommand
}
export type DeleteApiZonetypesByIdApiResponse = /** status 200 OK */ ApiResponse
export type DeleteApiZonetypesByIdApiArg = {
	/**   */
	id: number
	/** Language preference ('en-US', 'ar-AR', 'ku-KU') */
	'Accept-Language'?: string
}
export type ResponseError = {
	/**   */
	message?: string
	/**   */
	detailMessage?: string
	/**   */
	errorCode?: string | null
}
export type FacilityDto = {
	/**   */
	id?: number
	/**   */
	complexId?: number
	/**   */
	name?: string | null
	/**   */
	description?: string | null
	/**   */
	size?: number | null
}
export type ApiResponseOfIListOfFacilityDto = {
	/**   */
	error?: boolean
	/**   */
	message?: string | null
	/**   */
	details?: string | null
	/**   */
	responseErrors?: ResponseError[] | null
	/**   */
	totalCount?: number | null
	/**   */
	data?: FacilityDto[] | null
}
export type ApiResponse = {
	/**   */
	error?: boolean
	/**   */
	message?: string | null
	/**   */
	details?: string | null
	/**   */
	responseErrors?: ResponseError[] | null
	/**   */
	data?: any[] | null
	/**   */
	totalCount?: number | null
}
export type CreateFacilityCommand = {
	complexId?: number
	name?: string
	description?: string | null
	size?: number | null
	id?: number
}
export type FacilityDto2 = {
	/**   */
	id?: number
	/**   */
	complexId?: number
	/**   */
	name?: string | null
	/**   */
	description?: string | null
	/**   */
	size?: number | null
} | null
export type ApiResponseOfFacilityDto = {
	/**   */
	error?: boolean
	/**   */
	message?: string | null
	/**   */
	details?: string | null
	/**   */
	responseErrors?: ResponseError[] | null
	/**   */
	totalCount?: number | null
	data?: FacilityDto2
}
export type UpdateFacilityCommand = {
	complexId?: number
	name?: string
	description?: string | null
	size?: number | null
	id?: number
}
export type AmountType = any
export type AccountDto = {
	/**   */
	id?: string
	/**   */
	parentId?: string | null
	/**   */
	name?: string
	/**   */
	accountNumber?: number
	/**   */
	parentAccountNumber?: string | null
	/**   */
	fullAccountNumber?: string
	/**   */
	description?: string | null
	/**   */
	level?: number
	/**   */
	isMainAccount?: boolean
	/**   */
	isDisabled?: boolean
	/**   */
	balance?: number
	balanceType?: AmountType
	/**   */
	initialBalanceCredit?: number
	/**   */
	initialBalanceDebit?: number
	/**   */
	thirdPartyId?: string | null
	/**   */
	thirdPartyName?: string | null
	/**   */
	hasChildren?: boolean
}
export type ApiResponseOfIListOfAccountDto = {
	/**   */
	error?: boolean
	/**   */
	message?: string | null
	/**   */
	details?: string | null
	/**   */
	responseErrors?: ResponseError[] | null
	/**   */
	totalCount?: number | null
	/**   */
	data?: AccountDto[] | null
}
export type ProblemDetails = {
	/**   */
	type?: string | null
	/**   */
	title?: string | null
	/**   */
	status?: number | null
	/**   */
	detail?: string | null
	/**   */
	instance?: string | null
}
export type AccountTypeFilter = any
export type AccountStatusFilter = any
export type JournalType = any
export type AccountAccountStatementDtoItemDto = {
	/**   */
	journalItemId?: string
	/**   */
	journalNumber?: number
	journalType?: JournalType
	/**   */
	creditAmount?: number
	/**   */
	debitAmount?: number
	/** UTC datetime value */
	createdAt?: string
	/**   */
	invoiceNumber?: string | null
	/**   */
	invoiceIssueDate?: string | null
	/**   */
	checkNumber?: string | null
	/**   */
	checkIssueDate?: string | null
	/**   */
	checkBankId?: string | null
	/**   */
	contractId?: string | null
	/**   */
	contractNumber?: string | null
	/**   */
	journalNotes?: string | null
	/**   */
	itemNotes?: string | null
	/**   */
	unitName?: string | null
	/**   */
	otherAccounts?: string[]
}
export type ListResultOfAccountAccountStatementDtoItemDto = {
	/**   */
	itemsCount?: number
	/**   */
	items?: AccountAccountStatementDtoItemDto[] | null
	/**   */
	extraParameters?: any
} | null
export type AccountStatementDto = {
	/**   */
	accountId?: string
	/**   */
	accountName?: string | null
	/**   */
	fullAccountNumber?: string | null
	/**   */
	balance?: number
	balanceType?: AmountType
	items?: ListResultOfAccountAccountStatementDtoItemDto
} | null
export type ApiResponseOfAccountStatementDto = {
	/**   */
	error?: boolean
	/**   */
	message?: string | null
	/**   */
	details?: string | null
	/**   */
	responseErrors?: ResponseError[] | null
	/**   */
	totalCount?: number | null
	data?: AccountStatementDto
}
export type AdvertisementMediaType = any
export type LocalizedValue = {
	/**   */
	en: string
	/**   */
	ar: string
	/**   */
	ku: string
} | null
export type AdvertisementDto = {
	/**   */
	id?: string
	/**   */
	fileUrl?: string | null
	mediaType?: AdvertisementMediaType
	title?: LocalizedValue
	description?: LocalizedValue
	/**   */
	isEnabled?: boolean
	/**   */
	redirectLink?: string | null
	/**   */
	phoneNumber?: string | null
	/**   */
	emailAddress?: string | null
	/**   */
	notBefore?: string | null
	/**   */
	notAfter?: string | null
}
export type ApiResponseOfIListOfAdvertisementDto = {
	/**   */
	error?: boolean
	/**   */
	message?: string | null
	/**   */
	details?: string | null
	/**   */
	responseErrors?: ResponseError[] | null
	/**   */
	totalCount?: number | null
	/**   */
	data?: AdvertisementDto[] | null
}
export type IFormFile = Blob
export type LocalizedValue2 = {
	en: string
	ar: string
	ku: string
} | null
export type UpdateAdvertisementCommand = {
	id?: string
	title?: LocalizedValue2
	description?: LocalizedValue2
	redirectLink?: string | null
	phoneNumber?: string | null
	emailAddress?: string | null
	isEnabled?: boolean
	notBefore?: string | null
	notAfter?: string | null
}
export type NullableOfUserRole = any | null
export type LoginResponseDto = {
	/**   */
	authToken?: string | null
	/**   */
	refreshToken?: string | null
	/**   */
	userName?: string | null
	/**   */
	fullname?: string | null
	role?: NullableOfUserRole
	/**   */
	claims?: string[] | null
	/**   */
	phoneVerificationOtp?: string | null
	/**   */
	requirePhoneVerification?: boolean | null
} | null
export type ApiResponseOfLoginResponseDto = {
	/**   */
	error?: boolean
	/**   */
	message?: string | null
	/**   */
	details?: string | null
	/**   */
	responseErrors?: ResponseError[] | null
	/**   */
	totalCount?: number | null
	data?: LoginResponseDto
}
export type LoginUserCommand = {
	username: string | null
	password: string | null
	customerPhoneNumber: string | null
}
export type RefreshTokenCommand = {
	refreshToken?: string | null
}
export type LogoutCommand = {
	deviceToken?: string | null
	refreshToken?: string | null
}
export type CreateBankForm = {
	name?: string
	accountNumber?: string
	accountName?: string
}
export type UpdateBankForm = {
	name?: string
	accountNumber?: string
	accountName?: string
	id?: number
}
export type CreatePointForm = {
	lng?: number
	lat?: number
}
export type CreateBlockForm = {
	name?: string
	description?: string | null
	area?: number
	totalUnits?: number
	unitsAvailable?: number | null
	servicesIds?: number[]
	floorLevels?: number | null
	statusId?: number
	coordinates?: CreatePointForm[]
	blockAccess?: string | null
	zoneId?: number
	id?: number
}
export type UpdatePointForm = {
	id?: number | null
	lng?: number
	lat?: number
}
export type UpdateBlockForm = {
	name?: string
	description?: string | null
	area?: number
	totalUnits?: number
	unitsAvailable?: number | null
	servicesIds?: number[]
	floorLevels?: number | null
	statusId?: number
	coordinates?: UpdatePointForm[]
	blockAccess?: string | null
	zoneId?: number
	id?: number
}
export type DeleteBlockForm = {
	id?: number
}
export type BlockStatusDto = {
	/**   */
	id?: number
	/**   */
	name?: string
}
export type ApiResponseOfIListOfBlockStatusDto = {
	/**   */
	error?: boolean
	/**   */
	message?: string | null
	/**   */
	details?: string | null
	/**   */
	responseErrors?: ResponseError[] | null
	/**   */
	totalCount?: number | null
	/**   */
	data?: BlockStatusDto[] | null
}
export type BlockStatusDto2 = {
	/**   */
	id?: number
	/**   */
	name?: string
} | null
export type ApiResponseOfBlockStatusDto = {
	/**   */
	error?: boolean
	/**   */
	message?: string | null
	/**   */
	details?: string | null
	/**   */
	responseErrors?: ResponseError[] | null
	/**   */
	totalCount?: number | null
	data?: BlockStatusDto2
}
export type CreateBlockStatusCommand = {
	name?: string
	id?: number
}
export type UpdateBlockStatusCommand = {
	name?: string
	id?: number
}
export type LocalizedValue3 = {
	/**   */
	en: string
	/**   */
	ar: string
	/**   */
	ku: string
}
export type ComplexService = {
	name?: LocalizedValue3
	/**   */
	iconName?: string
	/**   */
	hexColor?: string
}
export type ComplexServiceGroup = {
	title?: LocalizedValue3
	/**   */
	services?: ComplexService[]
}
export type ComplexContactInfo = {
	/**   */
	address?: string | null
	/**   */
	officeOpeningHours?: string | null
	/**   */
	phoneNumbers?: string[]
	/**   */
	emails?: string[]
	/**   */
	youtubeLinks?: string[]
	/**   */
	facebookLinks?: string[]
	/**   */
	instagramLinks?: string[]
	/**   */
	telegramLinks?: string[]
	/**   */
	tikTokLinks?: string[]
} | null
export type TermsAndConditionsInfo = {
	title?: LocalizedValue3
	subtitle?: LocalizedValue3
	featuresTitle?: LocalizedValue3
	/**   */
	features?: LocalizedValue3[]
	targetGroupsTitle?: LocalizedValue3
	/**   */
	targetGroups?: any[]
}
export type HomeLinkActionType = any
export type HomeSectionInfo = {
	/**   */
	iconName?: string
	/**   */
	iconColor?: string
	/**   */
	backgroundColor?: string
	title?: LocalizedValue3
	description?: LocalizedValue3
	linkText?: LocalizedValue3
	linkActionType?: HomeLinkActionType
}
export type ComplexInfoDto = {
	/**   */
	name?: string
	description?: LocalizedValue
	/**   */
	area?: number
	/**   */
	capacity?: number
	/**   */
	services?: ComplexServiceGroup[]
	contactInfo?: ComplexContactInfo
	/**   */
	termsAndConditions?: TermsAndConditionsInfo[]
	/**   */
	homeSections?: HomeSectionInfo[]
} | null
export type ApiResponseOfComplexInfoDto = {
	/**   */
	error?: boolean
	/**   */
	message?: string | null
	/**   */
	details?: string | null
	/**   */
	responseErrors?: ResponseError[] | null
	/**   */
	totalCount?: number | null
	data?: ComplexInfoDto
}
export type ComplexServiceDto = {
	/**   */
	name?: string
	/**   */
	iconName?: string
	/**   */
	hexColor?: string
}
export type ComplexServiceGroupDto = {
	/**   */
	title?: string
	/**   */
	services?: ComplexServiceDto[]
}
export type TermsAndConditionsDto = {
	/**   */
	title?: string
	/**   */
	subtitle?: string
	/**   */
	featuresTitle?: string
	/**   */
	features?: string[]
	/**   */
	targetGroupsTitle?: string
	/**   */
	targetGroups?: string[]
}
export type HomeSectionDto = {
	/**   */
	iconName?: string
	/**   */
	iconColor?: string
	/**   */
	backgroundColor?: string
	/**   */
	title?: string
	/**   */
	description?: string
	/**   */
	linkText?: string
	linkActionType?: HomeLinkActionType
}
export type AdvertisementLocalizedDto = {
	/**   */
	id?: string
	/**   */
	fileUrl?: string | null
	mediaType?: AdvertisementMediaType
	/**   */
	title?: string | null
	/**   */
	description?: string | null
	/**   */
	redirectLink?: string | null
	/**   */
	phoneNumber?: string | null
	/**   */
	emailAddress?: string | null
}
export type ComplexHomeDto = {
	/**   */
	name?: string
	/**   */
	description?: string | null
	/**   */
	area?: number
	/**   */
	capacity?: number
	/**   */
	nextPaymentsDuoDate?: (string | null)[] | null
	/**   */
	services?: ComplexServiceGroupDto[]
	contactInfo?: ComplexContactInfo
	/**   */
	termsAndConditions?: TermsAndConditionsDto[]
	/**   */
	homeSections?: HomeSectionDto[]
	/**   */
	advertisements?: AdvertisementLocalizedDto[]
} | null
export type ApiResponseOfComplexHomeDto = {
	/**   */
	error?: boolean
	/**   */
	message?: string | null
	/**   */
	details?: string | null
	/**   */
	responseErrors?: ResponseError[] | null
	/**   */
	totalCount?: number | null
	data?: ComplexHomeDto
}
export type GenericItem = {
	/**   */
	id?: number
	/**   */
	name?: string
}
export type ApiResponseOfIListOfGenericItem = {
	/**   */
	error?: boolean
	/**   */
	message?: string | null
	/**   */
	details?: string | null
	/**   */
	responseErrors?: ResponseError[] | null
	/**   */
	totalCount?: number | null
	/**   */
	data?: GenericItem[] | null
}
export type LocalizedValue4 = {
	en: string
	ar: string
	ku: string
}
export type ComplexService2 = {
	name?: LocalizedValue4
	iconName?: string
	hexColor?: string
}
export type ComplexServiceGroup2 = {
	title?: LocalizedValue4
	services?: ComplexService2[]
}
export type ComplexContactInfo2 = {
	address?: string | null
	officeOpeningHours?: string | null
	phoneNumbers?: string[]
	emails?: string[]
	youtubeLinks?: string[]
	facebookLinks?: string[]
	instagramLinks?: string[]
	telegramLinks?: string[]
	tikTokLinks?: string[]
} | null
export type TermsAndConditionsInfo2 = {
	title?: LocalizedValue4
	subtitle?: LocalizedValue4
	featuresTitle?: LocalizedValue4
	features?: LocalizedValue4[]
	targetGroupsTitle?: LocalizedValue4
	targetGroups?: any[]
}
export type HomeSectionInfo2 = {
	iconName?: string
	iconColor?: string
	backgroundColor?: string
	title?: LocalizedValue4
	description?: LocalizedValue4
	linkText?: LocalizedValue4
	linkActionType?: HomeLinkActionType
}
export type UpdateComplexInfoCommand = {
	complexId?: number
	name?: string
	description?: LocalizedValue2
	area?: number
	capacity?: number
	services?: ComplexServiceGroup2[]
	contactInfo?: ComplexContactInfo2
	termsAndConditions?: TermsAndConditionsInfo2[]
	homeSections?: HomeSectionInfo2[]
}
export type ContractFormType = any
export type PaymentType = any
export type ContractStatus = any
export type BlockMinimalDto = {
	/**   */
	id?: number
	/**   */
	name?: string
} | null
export type UnitStatus = any
export type UnitMinimalDto = {
	/**   */
	id?: number
	/**   */
	name?: string
	/**   */
	area?: number
	block?: BlockMinimalDto
	status?: UnitStatus
	/**   */
	coverImageFileId?: string
	/**   */
	zoneName?: string | null
}
export type Gender = any
export type CustomerDto = {
	/**   */
	id?: number
	/**   */
	firstName?: string
	/**   */
	middleName?: string
	/**   */
	thirdName?: string
	/**   */
	fourthName?: string
	/**   */
	surname?: string | null
	gender?: Gender
	/**   */
	phoneNumber?: string
	/**   */
	secondPhoneNumber?: string | null
	/**   */
	govId?: string
	/**   */
	dateOfBirth?: string | null
	/**   */
	materialStatus?: string | null
	/**   */
	jobTitle?: string | null
	/**   */
	identityNumber?: string | null
	/**   */
	familyNumber?: string | null
	/**   */
	identityIssueDate?: string | null
	/**   */
	residenceNumber?: string | null
	/**   */
	residenceFormNumber?: string | null
	/**   */
	residenceAddress?: string | null
	/**   */
	residenceIssueDate?: string | null
	/**   */
	zone?: string | null
	/**   */
	street?: string | null
	/**   */
	propertyNumber?: string | null
	/**   */
	ownershipPercentage?: number | null
	/**   */
	isMain?: boolean | null
} | null
export type ContractSmallDto = {
	/**   */
	id?: number
	/**   */
	contractSerialNumber?: string | null
	/**   */
	newPricePerMeter?: number
	/**   */
	netAmount?: number
	/**   */
	paidAmount?: number
	/**   */
	downPayment?: number | null
	paymentType?: PaymentType
	/** UTC datetime value */
	startDate?: string
	/**   */
	endDate?: string | null
	status?: ContractStatus
	unit?: UnitMinimalDto
	customer?: CustomerDto
	/**   */
	contractDate?: string | null
}
export type ApiResponseOfIListOfContractSmallDto = {
	/**   */
	error?: boolean
	/**   */
	message?: string | null
	/**   */
	details?: string | null
	/**   */
	responseErrors?: ResponseError[] | null
	/**   */
	totalCount?: number | null
	/**   */
	data?: ContractSmallDto[] | null
}
export type NullableOfDownPaymentType = any | null
export type CreateCustomerForm = {
	firstName?: string
	middleName?: string
	thirdName?: string
	fourthName?: string
	surname?: string
	gender?: Gender
	/** allowed format <b>^\+?[0-9]\d{3,14}$</b> */
	phoneNumber?: string
	secondPhoneNumber?: string | null
	govId?: string
	dateOfBirth?: string | null
	materialStatus?: string | null
	jobTitle?: string | null
	identityNumber?: string | null
	familyNumber?: string | null
	identityIssueDate?: string | null
	residenceNumber?: string | null
	residenceFormNumber?: string | null
	residenceAddress?: string | null
	residenceIssueDate?: string | null
	zone?: string | null
	street?: string | null
	propertyNumber?: string | null
	ownershipPercentage?: number | null
	isMain?: boolean | null
}
export type ContractAttachmentType = any
export type CreateContractAttachmentForm = {
	attachmentId?: number
	attachmentType?: ContractAttachmentType
	id?: number
}
export type CreateContractPaymentForm = {
	name?: string | null
	paymentAmount?: number
	payDueDate?: string | null
}
export type CreateContractCommand = {
	pricePerMeter?: number
	newPricePerMeter?: number
	newPricePerMeterNote?: string | null
	managementAmount?: number
	downPayment?: number | null
	paymentType?: PaymentType
	/** UTC datetime value */
	startDate?: string
	paymentIntervalMonths?: number | null
	paymentsCount?: number | null
	paymentDueDate?: string | null
	amendmentsHistory?: string | null
	salesmanName?: string | null
	downPaymentType?: NullableOfDownPaymentType
	unitId?: number
	customers?: CreateCustomerForm[] | null
	bankId?: number | null
	attachments?: CreateContractAttachmentForm[]
	variablePayments?: CreateContractPaymentForm[]
	formType?: ContractFormType
	deliveryDuration?: string | null
	contractSettingId?: number
}
export type BillType = any
export type PaymentDto = {
	/**   */
	id?: number
	/**   */
	name?: string | null
	/**   */
	paymentAmount?: number
	/**   */
	remainingAmount?: number
	/**   */
	paidAmount?: number
	/**   */
	payDueDate?: string | null
	type?: BillType
}
export type CustomerDto2 = {
	/**   */
	id?: number
	/**   */
	firstName?: string
	/**   */
	middleName?: string
	/**   */
	thirdName?: string
	/**   */
	fourthName?: string
	/**   */
	surname?: string | null
	gender?: Gender
	/**   */
	phoneNumber?: string
	/**   */
	secondPhoneNumber?: string | null
	/**   */
	govId?: string
	/**   */
	dateOfBirth?: string | null
	/**   */
	materialStatus?: string | null
	/**   */
	jobTitle?: string | null
	/**   */
	identityNumber?: string | null
	/**   */
	familyNumber?: string | null
	/**   */
	identityIssueDate?: string | null
	/**   */
	residenceNumber?: string | null
	/**   */
	residenceFormNumber?: string | null
	/**   */
	residenceAddress?: string | null
	/**   */
	residenceIssueDate?: string | null
	/**   */
	zone?: string | null
	/**   */
	street?: string | null
	/**   */
	propertyNumber?: string | null
	/**   */
	ownershipPercentage?: number | null
	/**   */
	isMain?: boolean | null
}
export type BankDto = {
	/**   */
	id?: number
	/**   */
	name?: string
	/**   */
	accountNumber?: string
	/**   */
	accountName?: string
} | null
export type AttachmentMinimalDto = {
	/**   */
	id?: number
	/**   */
	givenName?: string
	/**   */
	url?: string
} | null
export type AttachmentMinimalDto2 = {
	/**   */
	id?: number
	/**   */
	givenName?: string
	/**   */
	url?: string
}
export type ContractAttachmentDto = {
	/**   */
	id?: number
	attachment?: AttachmentMinimalDto2
	attachmentType?: ContractAttachmentType
}
export type ContractDto = {
	/**   */
	id?: number
	/**   */
	pricePerMeter?: number
	/**   */
	newPricePerMeter?: number
	/**   */
	newPricePerMeterNote?: string | null
	/**   */
	managementAmount?: number
	/**   */
	netAmount?: number
	/**   */
	downPayment?: number | null
	paymentType?: PaymentType
	/** UTC datetime value */
	startDate?: string
	/**   */
	endDate?: string | null
	status?: ContractStatus
	/**   */
	paymentIntervalMonths?: number | null
	/**   */
	paymentsCount?: number | null
	/**   */
	paymentDueDate?: string | null
	/**   */
	rightsOfBothParties?: string | null
	/**   */
	obligationsOfBothParties?: string | null
	/**   */
	amendmentsHistory?: string | null
	/**   */
	salesmanName?: string | null
	/**   */
	deliveryDuration?: string | null
	/**   */
	contractSerialNumber?: string | null
	/**   */
	contractDate?: string | null
	downPaymentType?: NullableOfDownPaymentType
	unit?: UnitMinimalDto
	/**   */
	payments?: PaymentDto[] | null
	/**   */
	customers?: CustomerDto2[]
	bank?: BankDto
	signedCopy?: AttachmentMinimalDto
	/**   */
	attachments?: ContractAttachmentDto[]
	/**   */
	contractSettingId?: number | null
} | null
export type ApiResponseOfContractDto = {
	/**   */
	error?: boolean
	/**   */
	message?: string | null
	/**   */
	details?: string | null
	/**   */
	responseErrors?: ResponseError[] | null
	/**   */
	totalCount?: number | null
	data?: ContractDto
}
export type CustomerDto3 = {
	id?: number
	firstName?: string
	middleName?: string
	thirdName?: string
	fourthName?: string
	surname?: string | null
	gender?: Gender
	phoneNumber?: string
	secondPhoneNumber?: string | null
	govId?: string
	dateOfBirth?: string | null
	materialStatus?: string | null
	jobTitle?: string | null
	identityNumber?: string | null
	familyNumber?: string | null
	identityIssueDate?: string | null
	residenceNumber?: string | null
	residenceFormNumber?: string | null
	residenceAddress?: string | null
	residenceIssueDate?: string | null
	zone?: string | null
	street?: string | null
	propertyNumber?: string | null
	ownershipPercentage?: number | null
	isMain?: boolean | null
}
export type UpdateContractCommand = {
	pricePerMeter?: number
	newPricePerMeter?: number
	newPricePerMeterNote?: string | null
	managementAmount?: number
	unitId?: number
	downPayment?: number | null
	paymentType?: PaymentType
	/** UTC datetime value */
	startDate?: string
	endDate?: string | null
	status?: ContractStatus
	paymentIntervalMonths?: number | null
	paymentDueDate?: string | null
	paymentsCount?: number | null
	amendmentsHistory?: string | null
	signedCopyId?: number | null
	salesmanName?: string | null
	downPaymentType?: NullableOfDownPaymentType
	variablePayments?: CreateContractPaymentForm[]
	customers?: CustomerDto3[]
	deliveryDuration?: string | null
	contractDate?: string | null
	contractSettingId?: number
}
export type ConvertApplicationToContractCommand = {
	/** UTC datetime value */
	contractDate?: string
}
export type AddContractSignedCopyForm = {
	signedCopyId?: number
}
export type ChangeContractStatusForm = {
	status?: ContractStatus
}
export type ContractSettingDto = {
	/**   */
	id?: number
	/**   */
	name?: string
	/**   */
	pricePerMeter?: number
	/**   */
	managementAmount?: number
	/**   */
	downPayment?: number | null
	downPaymentType?: NullableOfDownPaymentType
	paymentType?: PaymentType
} | null
export type ApiResponseOfContractSettingDto = {
	/**   */
	error?: boolean
	/**   */
	message?: string | null
	/**   */
	details?: string | null
	/**   */
	responseErrors?: ResponseError[] | null
	/**   */
	totalCount?: number | null
	data?: ContractSettingDto
}
export type DownPaymentType = any
export type CreateContractSettingCommand = {
	name?: string
	pricePerMeter?: number
	marketingPercentage?: number
	managementAmount?: number
	downPayment?: number
	downPaymentType?: DownPaymentType
	paymentType?: PaymentType
	id?: number
}
export type ContractSettingDto2 = {
	/**   */
	id?: number
	/**   */
	name?: string
	/**   */
	pricePerMeter?: number
	/**   */
	managementAmount?: number
	/**   */
	downPayment?: number | null
	downPaymentType?: NullableOfDownPaymentType
	paymentType?: PaymentType
}
export type ApiResponseOfListOfContractSettingDto = {
	/**   */
	error?: boolean
	/**   */
	message?: string | null
	/**   */
	details?: string | null
	/**   */
	responseErrors?: ResponseError[] | null
	/**   */
	totalCount?: number | null
	/**   */
	data?: ContractSettingDto2[] | null
}
export type UpdateContractSettingCommand = {
	name?: string
	pricePerMeter?: number
	marketingPercentage?: number
	managementAmount?: number
	downPayment?: number
	downPaymentType?: DownPaymentType
	paymentType?: PaymentType
	id?: number
}
export type ApiResponseOfIListOfCustomerDto = {
	/**   */
	error?: boolean
	/**   */
	message?: string | null
	/**   */
	details?: string | null
	/**   */
	responseErrors?: ResponseError[] | null
	/**   */
	totalCount?: number | null
	/**   */
	data?: CustomerDto2[] | null
}
export type ApiResponseOfCustomerDto = {
	/**   */
	error?: boolean
	/**   */
	message?: string | null
	/**   */
	details?: string | null
	/**   */
	responseErrors?: ResponseError[] | null
	/**   */
	totalCount?: number | null
	data?: CustomerDto
}
export type UpdateCustomerCommand = {
	firstName?: string
	secondName?: string
	thirdName?: string
	fourthName?: string
	surname?: string | null
	gender?: Gender
	phoneNumber?: string
	secondPhoneNumber?: string | null
	govId?: string
	dateOfBirth?: string | null
	materialStatus?: string | null
	jobTitle?: string | null
	identityNumber?: string | null
	familyNumber?: string | null
	identityIssueDate?: string | null
	residenceNumber?: string | null
	residenceFormNumber?: string | null
	residenceAddress?: string | null
	residenceIssueDate?: string | null
	zone?: string | null
	street?: string | null
	propertyNumber?: string | null
}
export type NullableOfGender = any | null
export type RegisterCustomerCommand = {
	/** allowed format <b>^\+?[0-9]\d{3,14}$</b> */
	phoneNumber?: string | null
	firstName?: string | null
	secondName?: string | null
	thirdName?: string | null
	fourthName?: string | null
	sureName?: string | null
	gender?: NullableOfGender
	govId?: string | null
	dateOfBirth?: string | null
}
export type ConfirmMyCustomerAccountRegistrationCommand = {
	otp?: string | null
}
export type LoginToMyCustomerAccountByOtpCommand = {
	otp?: string | null
}
export type AttachmentSummary = {
	/**   */
	id?: number | null
	/**   */
	title?: string | null
	/**   */
	url?: string | null
	/**   */
	templateId?: string | null
}
export type FaqDto = {
	/**   */
	id?: string
	question?: LocalizedValue3
	answer?: LocalizedValue3
}
export type ApiResponseOfIListOfFaqDto = {
	/**   */
	error?: boolean
	/**   */
	message?: string | null
	/**   */
	details?: string | null
	/**   */
	responseErrors?: ResponseError[] | null
	/**   */
	totalCount?: number | null
	/**   */
	data?: FaqDto[] | null
}
export type CreateFaqCommand = {
	question?: LocalizedValue2
	answer?: LocalizedValue2
}
export type UpdateFaqCommand = {
	id?: string
	question?: LocalizedValue2
	answer?: LocalizedValue2
}
export type FaqSummaryDto = {
	/**   */
	id?: string
	/**   */
	question?: string
	/**   */
	answer?: string
}
export type ApiResponseOfIListOfFaqSummaryDto = {
	/**   */
	error?: boolean
	/**   */
	message?: string | null
	/**   */
	details?: string | null
	/**   */
	responseErrors?: ResponseError[] | null
	/**   */
	totalCount?: number | null
	/**   */
	data?: FaqSummaryDto[] | null
}
export type JournalCheckInfo = {
	/**   */
	number: string
	/** UTC datetime value */
	issueDate: string
	/**   */
	bankId: string
} | null
export type InvoiceInfo = {
	/**   */
	number: string
	/** UTC datetime value */
	issueDate: string
} | null
export type ContractInfo = {
	/**   */
	id?: string
	/**   */
	number?: string
} | null
export type JournalItemDto = {
	/**   */
	id?: string
	/**   */
	creditAmount?: number
	/**   */
	debitAmount?: number
	/**   */
	accountId?: string
	/**   */
	accountName?: string | null
	/**   */
	fullAccountNumber?: string | null
	/**   */
	itemIndex?: number
	/**   */
	notes?: string | null
}
export type JournalItemChangeDto = {
	/**   */
	itemIndex?: number
	/**   */
	itemId?: string
	/**   */
	changes?: string | null
}
export type JournalChangeDto = {
	/**   */
	username?: string
	/**   */
	actionDate?: string | null
	/**   */
	changes?: string
	/**   */
	childChanges?: JournalItemChangeDto[] | null
}
export type JournalDto = {
	/**   */
	id?: string
	/**   */
	number?: number
	type?: JournalType
	/** UTC datetime value */
	createdAt?: string
	/** UTC datetime value */
	journalDate?: string
	/**   */
	notes?: string | null
	/**   */
	totalCredit?: number
	/**   */
	totalDebit?: number
	check?: JournalCheckInfo
	invoice?: InvoiceInfo
	contract?: ContractInfo
	/**   */
	relativeJournalId?: string | null
	/**   */
	relativeJournalNumber?: number | null
	/**   */
	transactionId?: string | null
	/**   */
	items?: JournalItemDto[]
	/**   */
	changesHistory?: JournalChangeDto[] | null
} | null
export type ApiResponseOfJournalDto = {
	/**   */
	error?: boolean
	/**   */
	message?: string | null
	/**   */
	details?: string | null
	/**   */
	responseErrors?: ResponseError[] | null
	/**   */
	totalCount?: number | null
	data?: JournalDto
}
export type JournalCheckInfo2 = {
	number: string
	/** UTC datetime value */
	issueDate: string
	bankId: string
} | null
export type InvoiceInfo2 = {
	number: string
	/** UTC datetime value */
	issueDate: string
} | null
export type NewJournalItemRequest = {
	accountId?: string
	itemIndex?: number | null
	creditAmount?: number
	debitAmount?: number
	notes?: string | null
}
export type CreateJournalCommand = {
	contractId?: number | null
	journalType?: JournalType
	journalDate?: string | null
	notes?: string | null
	check?: JournalCheckInfo2
	invoice?: InvoiceInfo2
	relativeJournalId?: string | null
	items?: NewJournalItemRequest[]
}
export type BaseAccountDto = {
	/**   */
	number: string
	/**   */
	name: string
}
export type JournalSummaryDto = {
	/**   */
	id?: string
	/** UTC datetime value */
	journalDate?: string
	/** UTC datetime value */
	createdAt?: string
	/**   */
	number?: number
	type?: JournalType
	/**   */
	totalDebit?: number
	/**   */
	totalCredit?: number
	/**   */
	creditAccounts?: BaseAccountDto[]
	/**   */
	debitAccounts?: any[]
	/**   */
	invoiceNumber?: string | null
	/**   */
	invoiceIssueDate?: string | null
	/**   */
	checkNumber?: string | null
	/**   */
	checkIssueDate?: string | null
	/**   */
	contractId?: string | null
	/**   */
	contractNumber?: string | null
	/**   */
	transactionId?: string | null
}
export type ApiResponseOfIReadOnlyListOfJournalSummaryDto = {
	/**   */
	error?: boolean
	/**   */
	message?: string | null
	/**   */
	details?: string | null
	/**   */
	responseErrors?: ResponseError[] | null
	/**   */
	totalCount?: number | null
	/**   */
	data?: JournalSummaryDto[] | null
}
export type UpdatedJournalItemRequest = {
	id?: string | null
	itemIndex?: number
	accountId?: string | null
	creditAmount?: number
	debitAmount?: number
	notes?: string | null
}
export type UpdateJournalCommand = {
	id?: string
	contractId?: number | null
	notes?: string | null
	check?: JournalCheckInfo2
	invoice?: InvoiceInfo2
	relativeJournalId?: string | null
	items?: UpdatedJournalItemRequest[]
}
export type JournalDto2 = {
	/**   */
	id?: string
	/**   */
	number?: number
	type?: JournalType
	/** UTC datetime value */
	createdAt?: string
	/** UTC datetime value */
	journalDate?: string
	/**   */
	notes?: string | null
	/**   */
	totalCredit?: number
	/**   */
	totalDebit?: number
	check?: JournalCheckInfo
	invoice?: InvoiceInfo
	contract?: ContractInfo
	/**   */
	relativeJournalId?: string | null
	/**   */
	relativeJournalNumber?: number | null
	/**   */
	transactionId?: string | null
	/**   */
	items?: JournalItemDto[]
	/**   */
	changesHistory?: JournalChangeDto[] | null
}
export type PaymentTemplateDetailDto = {
	id?: number
	paymentTemplateId?: number
	name?: string
	paymentAmount?: number
	duration?: number
}
export type CreatePaymentTemplateCommand = {
	name?: string
	unitArea?: number
	paymentType?: PaymentType
	paymentTemplateDetails?: PaymentTemplateDetailDto[]
}
export type UpdatePaymentTemplateCommand = {
	id?: number
	name?: string
	unitArea?: number
	paymentType?: PaymentType
	paymentTemplateDetails?: PaymentTemplateDetailDto[]
}
export type UpdatePermissionForm = {
	userDefinedName?: string | null
	id?: number
}
export type CreatePermissionGroupForm = {
	name?: string
	permissionsIds?: number[]
	id?: number
}
export type UpdatePermissionGroupForm = {
	name?: string
	id?: number
}
export type UpdateGroupPermissionsForm = {
	permissionsIds?: number[]
	id?: number
}
export type UnitReportDto = {
	/**   */
	unitId?: number
	/**   */
	contractId?: number
	/**   */
	unitName: string
	/**   */
	contractName?: string | null
	/**   */
	customerId?: number | null
	/**   */
	blockName: string
	/**   */
	zoneName: string
	/** UTC datetime value */
	contractDate: string
}
export type CreateServiceTypeForm = {
	name?: string
	id?: number
}
export type ServiceTypeDto = {
	/**   */
	id?: number
	/**   */
	name?: string
} | null
export type ApiResponseOfServiceTypeDto = {
	/**   */
	error?: boolean
	/**   */
	message?: string | null
	/**   */
	details?: string | null
	/**   */
	responseErrors?: ResponseError[] | null
	/**   */
	totalCount?: number | null
	data?: ServiceTypeDto
}
export type UpdateServiceTypeForm = {
	name?: string
	id?: number
}
export type CustomerAttachmentTemplateDto = {
	/**   */
	id?: string
	/**   */
	title: string
	/**   */
	isOptional?: boolean
}
export type ApplicationSettingsDto = {
	/**   */
	phoneNumberRegex: string
	/**   */
	phoneNumberMaskRegex: string
	/**   */
	customerAttachmentTemplates: CustomerAttachmentTemplateDto[]
}
export type CreateUnitCommand = {
	name?: string
	coordinates?: CreatePointForm[]
	status?: UnitStatus
	area?: number
	reserveDate?: string | null
	saleDate?: string | null
	priority?: number
	blockId?: number
	id?: number
}
export type ApiResponseOfIListOfUnitMinimalDto = {
	/**   */
	error?: boolean
	/**   */
	message?: string | null
	/**   */
	details?: string | null
	/**   */
	responseErrors?: ResponseError[] | null
	/**   */
	totalCount?: number | null
	/**   */
	data?: UnitMinimalDto[] | null
}
export type UpdateUnitCommand = {
	name?: string
	coordinates?: UpdatePointForm[]
	status?: UnitStatus
	area?: number
	reserveDate?: string | null
	saleDate?: string | null
	priority?: number
	blockId?: number
	id?: number
}
export type ApiResponseOfIListOfPaymentDto = {
	/**   */
	error?: boolean
	/**   */
	message?: string | null
	/**   */
	details?: string | null
	/**   */
	responseErrors?: ResponseError[] | null
	/**   */
	totalCount?: number | null
	/**   */
	data?: PaymentDto[] | null
}
export type UnitProgressDetailsDto = {
	/**   */
	imageFileId?: string
	/**   */
	title?: string | null
	/**   */
	description?: string | null
}
export type ApiResponseOfIListOfUnitProgressDetailsDto = {
	/**   */
	error?: boolean
	/**   */
	message?: string | null
	/**   */
	details?: string | null
	/**   */
	responseErrors?: ResponseError[] | null
	/**   */
	totalCount?: number | null
	/**   */
	data?: UnitProgressDetailsDto[] | null
}
export type UnitProgressDto = {
	/**   */
	id?: string
	/**   */
	unitId?: number
	/**   */
	imageFileId?: string
	title?: LocalizedValue
	description?: LocalizedValue
}
export type ApiResponseOfIListOfUnitProgressDto = {
	/**   */
	error?: boolean
	/**   */
	message?: string | null
	/**   */
	details?: string | null
	/**   */
	responseErrors?: ResponseError[] | null
	/**   */
	totalCount?: number | null
	/**   */
	data?: UnitProgressDto[] | null
}
export type UpdateUnitProgressCommand = {
	id?: string
	title?: LocalizedValue2
	description?: LocalizedValue2
}
export type UpdateUserForm = {
	firstName?: string | null
	middleName?: string | null
	lastName?: string | null
	password?: string | null
	phoneNumber?: string | null
	id?: number
}
export type UserRole = any
export type RegisterForm = {
	firstName?: string
	middleName?: string
	lastName?: string
	email?: string
	phoneNumber?: string | null
	password?: string
	role?: UserRole
	id?: number
}
export type UpdateUserPermissionsForm = {
	permissionsIds?: number[]
	id?: number
}
export type AddPermissionGroupToUserForm = {
	permissionGroupId?: number
}
export type DeleteUserPermissionGroupForm = {
	userPermissionGroupId?: number
}
export type UserType = any
export type ProfileDto = {
	userType?: UserType
	/**   */
	preferredLanguage?: string
	/**   */
	firstName?: string
	/**   */
	secondName?: string | null
	/**   */
	thirdName?: string | null
	/**   */
	fourthName?: string | null
	/**   */
	surname?: string | null
	gender?: NullableOfGender
	/**   */
	phoneNumber?: string | null
	/**   */
	secondPhoneNumber?: string | null
	/**   */
	govId?: string | null
	/**   */
	dateOfBirth?: string | null
	/**   */
	materialStatus?: string | null
	/**   */
	jobTitle?: string | null
	/**   */
	identityNumber?: string | null
	/**   */
	familyNumber?: string | null
	/**   */
	identityIssueDate?: string | null
	/**   */
	residenceNumber?: string | null
	/**   */
	residenceFormNumber?: string | null
	/**   */
	residenceAddress?: string | null
	/**   */
	residenceIssueDate?: string | null
	/**   */
	zone?: string | null
	/**   */
	street?: string | null
	/**   */
	propertyNumber?: string | null
	/**   */
	reservedUnitDetails?: string | null
} | null
export type ApiResponseOfProfileDto = {
	/**   */
	error?: boolean
	/**   */
	message?: string | null
	/**   */
	details?: string | null
	/**   */
	responseErrors?: ResponseError[] | null
	/**   */
	totalCount?: number | null
	data?: ProfileDto
}
export type UpdateMyProfileCommand = {
	preferredLanguage?: string
	firstName?: string
	secondName?: string
	thirdName?: string
	fourthName?: string
	surname?: string | null
	gender?: Gender
	secondPhoneNumber?: string | null
	govId?: string
	dateOfBirth?: string | null
	materialStatus?: string | null
	jobTitle?: string | null
	identityNumber?: string | null
	familyNumber?: string | null
	identityIssueDate?: string | null
	residenceNumber?: string | null
	residenceFormNumber?: string | null
	residenceAddress?: string | null
	residenceIssueDate?: string | null
	zone?: string | null
	street?: string | null
	propertyNumber?: string | null
	reservedUnitDetails?: string | null
}
export type RegisterUserDeviceCommand = {
	deviceName?: string | null
	deviceToken?: string | null
}
export type ZoneTypeDto = {
	/**   */
	id?: number
	/**   */
	name?: string
} | null
export type ServiceTypeDto2 = {
	/**   */
	id?: number
	/**   */
	name?: string
}
export type PointDto = {
	/**   */
	lng?: number
	/**   */
	lat?: number
}
export type ZoneDto = {
	/**   */
	id?: number
	/**   */
	name?: string
	/**   */
	zoneTypeId?: number
	type?: ZoneTypeDto
	/**   */
	description?: string
	/**   */
	area?: number
	/**   */
	capacity?: number
	/**   */
	services?: ServiceTypeDto2[] | null
	/**   */
	zoneAccess?: string
	/**   */
	legalRestrictions?: string
	/**   */
	coordinates?: PointDto[] | null
}
export type ApiResponseOfListOfZoneDto = {
	/**   */
	error?: boolean
	/**   */
	message?: string | null
	/**   */
	details?: string | null
	/**   */
	responseErrors?: ResponseError[] | null
	/**   */
	totalCount?: number | null
	/**   */
	data?: ZoneDto[] | null
}
export type ZoneDto2 = {
	/**   */
	id?: number
	/**   */
	name?: string
	/**   */
	zoneTypeId?: number
	type?: ZoneTypeDto
	/**   */
	description?: string
	/**   */
	area?: number
	/**   */
	capacity?: number
	/**   */
	services?: ServiceTypeDto2[] | null
	/**   */
	zoneAccess?: string
	/**   */
	legalRestrictions?: string
	/**   */
	coordinates?: PointDto[] | null
} | null
export type ApiResponseOfZoneDto = {
	/**   */
	error?: boolean
	/**   */
	message?: string | null
	/**   */
	details?: string | null
	/**   */
	responseErrors?: ResponseError[] | null
	/**   */
	totalCount?: number | null
	data?: ZoneDto2
}
export type CreateZoneCommand = {
	name?: string
	zoneTypeId?: number
	description?: string
	area?: number
	capacity?: number
	servicesIds?: number[]
	zoneAccess?: string
	legalRestrictions?: string
	coordinates?: CreatePointForm[]
	complexId?: number
	id?: number
}
export type UpdateZoneCommand = {
	name?: string | null
	zoneTypeId?: number | null
	description?: string | null
	area?: number | null
	capacity?: number | null
	servicesIds?: number[] | null
	zoneAccess?: string | null
	legalRestrictions?: string | null
	coordinates?: UpdatePointForm[]
	id?: number
}
export type ZoneTypeDto2 = {
	/**   */
	id?: number
	/**   */
	name?: string
}
export type ApiResponseOfListOfZoneTypeDto = {
	/**   */
	error?: boolean
	/**   */
	message?: string | null
	/**   */
	details?: string | null
	/**   */
	responseErrors?: ResponseError[] | null
	/**   */
	totalCount?: number | null
	/**   */
	data?: ZoneTypeDto2[] | null
}
export type ApiResponseOfZoneTypeDto = {
	/**   */
	error?: boolean
	/**   */
	message?: string | null
	/**   */
	details?: string | null
	/**   */
	responseErrors?: ResponseError[] | null
	/**   */
	totalCount?: number | null
	data?: ZoneTypeDto
}
export type CreateZoneTypeCommand = {
	name?: string
	id?: number
}
export type UpdateZoneTypeCommand = {
	name?: string
	id?: number
}

export { injectedRtkApi as api }

export const {
	useGetApiFacilitiesQuery,
	useLazyGetApiFacilitiesQuery,
	usePostApiFacilitiesMutation,
	useGetApiFacilitiesByIdQuery,
	useLazyGetApiFacilitiesByIdQuery,
	usePatchApiFacilitiesByIdMutation,
	useDeleteApiFacilitiesByIdMutation,
	useGetApiAccountantaccountsQuery,
	useLazyGetApiAccountantaccountsQuery,
	useGetApiAccountantaccountsByIdStatementQuery,
	useLazyGetApiAccountantaccountsByIdStatementQuery,
	useGetApiAdvertisementsByFileNameQuery,
	useLazyGetApiAdvertisementsByFileNameQuery,
	useGetApiAdvertisementsQuery,
	useLazyGetApiAdvertisementsQuery,
	usePostApiAdvertisementsMutation,
	usePutApiAdvertisementsMutation,
	useDeleteApiAdvertisementsByIdMutation,
	usePostApiAuthMutation,
	usePostApiAuthRefreshtokenMutation,
	usePostApiAuthLogoutMutation,
	useGetApiBanksQuery,
	useLazyGetApiBanksQuery,
	usePostApiBanksMutation,
	useGetApiBanksByIdQuery,
	useLazyGetApiBanksByIdQuery,
	usePatchApiBanksByIdMutation,
	useGetApiBlocksQuery,
	useLazyGetApiBlocksQuery,
	usePostApiBlocksMutation,
	useGetApiBlocksByIdQuery,
	useLazyGetApiBlocksByIdQuery,
	usePatchApiBlocksByIdMutation,
	useDeleteApiBlocksByIdMutation,
	useGetApiBlockstatusesQuery,
	useLazyGetApiBlockstatusesQuery,
	usePostApiBlockstatusesMutation,
	usePatchApiBlockstatusesByIdMutation,
	useDeleteApiBlockstatusesByIdMutation,
	useGetApiComplexByIdQuery,
	useLazyGetApiComplexByIdQuery,
	useGetApiComplexByIdHomeQuery,
	useLazyGetApiComplexByIdHomeQuery,
	useGetApiComplexSummaryQuery,
	useLazyGetApiComplexSummaryQuery,
	usePutApiComplexMutation,
	useGetApiContractsStatsQuery,
	useLazyGetApiContractsStatsQuery,
	useGetApiContractsQuery,
	useLazyGetApiContractsQuery,
	usePostApiContractsMutation,
	useGetApiContractsMeQuery,
	useLazyGetApiContractsMeQuery,
	useGetApiContractsByIdQuery,
	useLazyGetApiContractsByIdQuery,
	usePatchApiContractsByIdMutation,
	usePostApiContractsByIdConvertToContractMutation,
	usePutApiContractsByIdAddsignedcopyMutation,
	usePutApiContractsByIdStatusMutation,
	usePostApiContractsAttachmentMutation,
	usePostApiContractsettingsMutation,
	useGetApiContractsettingsQuery,
	useLazyGetApiContractsettingsQuery,
	usePatchApiContractsettingsByIdMutation,
	useGetApiContractsettingsByIdQuery,
	useLazyGetApiContractsettingsByIdQuery,
	useGetApiCustomersQuery,
	useLazyGetApiCustomersQuery,
	useGetApiCustomersByIdQuery,
	useLazyGetApiCustomersByIdQuery,
	usePutApiCustomersByIdMutation,
	usePostApiCustomersRegisterMutation,
	usePostApiCustomersConfirmRegistrationMutation,
	usePostApiCustomersLoginByOtpMutation,
	useGetApiCustomersMeAttachmentsQuery,
	useLazyGetApiCustomersMeAttachmentsQuery,
	usePutApiCustomersMeAttachmentsMutation,
	useDeleteApiCustomersMeAttachmentsByIdMutation,
	useGetApiCustomersByIdAttachmentsQuery,
	useLazyGetApiCustomersByIdAttachmentsQuery,
	useGetApiFaqQuery,
	useLazyGetApiFaqQuery,
	usePostApiFaqMutation,
	usePutApiFaqMutation,
	useGetApiFaqSummaryQuery,
	useLazyGetApiFaqSummaryQuery,
	useDeleteApiFaqByIdMutation,
	useGetApiFilesByContainerNameAndFileNameQuery,
	useLazyGetApiFilesByContainerNameAndFileNameQuery,
	usePostApiJournalsMutation,
	useGetApiJournalsQuery,
	useLazyGetApiJournalsQuery,
	usePutApiJournalsMutation,
	useGetApiJournalsByJournalIdQuery,
	useLazyGetApiJournalsByJournalIdQuery,
	useDeleteApiJournalsByJournalIdMutation,
	useGetApiPaymenttemplateQuery,
	useLazyGetApiPaymenttemplateQuery,
	usePostApiPaymenttemplateMutation,
	useGetApiPaymenttemplateByIdQuery,
	useLazyGetApiPaymenttemplateByIdQuery,
	usePatchApiPaymenttemplateByIdMutation,
	useDeleteApiPaymenttemplateByIdMutation,
	usePatchApiPermissionByIdMutation,
	useGetApiPermissionQuery,
	useLazyGetApiPermissionQuery,
	useGetApiPermissiongroupQuery,
	useLazyGetApiPermissiongroupQuery,
	usePostApiPermissiongroupMutation,
	useGetApiPermissiongroupByIdQuery,
	useLazyGetApiPermissiongroupByIdQuery,
	usePatchApiPermissiongroupByIdMutation,
	useDeleteApiPermissiongroupByIdMutation,
	usePatchApiPermissiongroupByIdPermissionsMutation,
	useGetApiReportByContractIdQuery,
	useLazyGetApiReportByContractIdQuery,
	useGetApiReportUnitsReportQuery,
	useLazyGetApiReportUnitsReportQuery,
	useGetApiReportApplicationsByContractIdQuery,
	useLazyGetApiReportApplicationsByContractIdQuery,
	useGetApiReportPaymentsQuery,
	useLazyGetApiReportPaymentsQuery,
	useGetApiReportJournalByJournalIdQuery,
	useLazyGetApiReportJournalByJournalIdQuery,
	useGetApiServicetypesQuery,
	useLazyGetApiServicetypesQuery,
	usePostApiServicetypesMutation,
	useGetApiServicetypesByIdQuery,
	useLazyGetApiServicetypesByIdQuery,
	usePatchApiServicetypesByIdMutation,
	useDeleteApiServicetypesByIdMutation,
	useGetApiSettingsQuery,
	useLazyGetApiSettingsQuery,
	useGetApiTermsandconditionsDownloadQuery,
	useLazyGetApiTermsandconditionsDownloadQuery,
	useGetApiTermsandconditionsQuery,
	useLazyGetApiTermsandconditionsQuery,
	useGetApiUnitsQuery,
	useLazyGetApiUnitsQuery,
	usePostApiUnitsMutation,
	useGetApiUnitsMeQuery,
	useLazyGetApiUnitsMeQuery,
	useGetApiUnitsByIdQuery,
	useLazyGetApiUnitsByIdQuery,
	usePatchApiUnitsByIdMutation,
	useDeleteApiUnitsByIdMutation,
	useGetApiUnitsGalleryByGalleryItemIdDownloadQuery,
	useLazyGetApiUnitsGalleryByGalleryItemIdDownloadQuery,
	useGetApiUnitsByUnitIdProgressMeDownloadAndFileIdQuery,
	useLazyGetApiUnitsByUnitIdProgressMeDownloadAndFileIdQuery,
	useGetApiUnitsByUnitIdMePaymentsQuery,
	useLazyGetApiUnitsByUnitIdMePaymentsQuery,
	useGetApiUnitsProgressMeQuery,
	useLazyGetApiUnitsProgressMeQuery,
	useGetApiUnitsProgressQuery,
	useLazyGetApiUnitsProgressQuery,
	usePostApiUnitsProgressMutation,
	usePutApiUnitsProgressMutation,
	useDeleteApiUnitsProgressByIdMutation,
	useGetApiUserByIdQuery,
	useLazyGetApiUserByIdQuery,
	usePatchApiUserByIdMutation,
	useGetApiUserQuery,
	useLazyGetApiUserQuery,
	usePostApiUserMutation,
	usePutApiUserByIdPermissionsMutation,
	usePutApiUserByIdPermissionsgroupMutation,
	useDeleteApiUserByIdPermissionsgroupMutation,
	useGetApiUserMeProfileQuery,
	useLazyGetApiUserMeProfileQuery,
	usePutApiUserMeProfileMutation,
	useDeleteApiUserMeMutation,
	usePostApiUsersDevicesMutation,
	useGetApiZonesQuery,
	useLazyGetApiZonesQuery,
	usePostApiZonesMutation,
	useGetApiZonesByIdQuery,
	useLazyGetApiZonesByIdQuery,
	usePatchApiZonesByIdMutation,
	useDeleteApiZonesByIdMutation,
	useGetApiZonetypesQuery,
	useLazyGetApiZonetypesQuery,
	usePostApiZonetypesMutation,
	useGetApiZonetypesByIdQuery,
	useLazyGetApiZonetypesByIdQuery,
	usePatchApiZonetypesByIdMutation,
	useDeleteApiZonetypesByIdMutation
} = injectedRtkApi
