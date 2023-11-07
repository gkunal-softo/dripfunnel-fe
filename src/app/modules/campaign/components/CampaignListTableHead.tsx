import React, {useEffect, useState} from 'react'
import {useIntl} from 'react-intl'
import {CampaignListTableBody} from './CampaignListTableBody'
import '../styles/_campaign.scss'
import {campaignObject} from '../core/_models'
import {OnboardingPage} from '../../onboarding/views/OnboardingPage'
import useGetBillingData from '../../../hooks/useGetBillingData'
import {BillingModal} from '../../onboarding/components/BillingModal'
import {BillingSummaryModal} from '../../onboarding/components/BillingSummaryModal'
import {useAuth} from '../../auth'
import {AddCardModal} from '../../onboarding/views/AddCardModal'
import {cardDetails} from '../../onboarding/core/_requests'
import {toast} from 'react-toastify'

export const CampaignListTableHead = ({
  campaignsData,
  getCampaignsList,
  checkedValue,
}: {
  campaignsData: campaignObject[]
  getCampaignsList: (value?: string) => void
  checkedValue: boolean
}) => {
  const [isPlanCancelled, setIsPlanCancelled] = useState<boolean>(false)
  const {getBillingDetailsAPI, onAccessBillingPortal} = useGetBillingData()
  const {billingData} = useAuth()
  const [loading, setLoading] = useState<boolean>(false)
  const [cardDigits, setCardDigits] = useState<string>('')
  const [expiryDateMonth, setExpiryDateMonth] = useState<string>('')
  const [expiryDateYear, setExpiryDateYear] = useState<string>('')

  const getCardDetails = async () => {
    try {
      const {
        data: {data, success},
      } = await cardDetails()
      if (success) {
        // setCardDigits(data?.card?.last4)
        // setExpiryDateMonth(data?.card?.exp_month)
        // setExpiryDateYear(data?.card?.exp_year)
        // setRunCardDetailsApi(false)
      }
    } catch (err: any) {
      toast.error(err.message)
    } finally {
      setLoading(false)
    }
  }

  return (
    <>
      <div className='table-responsive'>
        <table className='table table-hover campaigns-table'>
          {campaignsData.map((item: campaignObject) => (
            <>
              <CampaignListTableBody
                key={item.campaignId}
                name={item.name}
                campaignId={item.campaignId}
                progressPercent={'40'}
                listOfLeads={'1'}
                allLeads={'55'}
                acceptanceRate={'67'}
                replyRate={'100'}
                createdAtDate={item.createdAt}
                status={item.status}
                getCampaignsList={getCampaignsList}
                leadlistCount={item.leadlistCount}
                totalLeadsCount={item.totalLeadsCount}
                checkedValue={checkedValue}
                setIsPlanCancelled={setIsPlanCancelled}
              />
              <div className='mt-5'></div>
            </>
          ))}
        </table>
      </div>
      {/* <BillingModal
        setModalShow={setIsPlanCancelled}
        modalShow={isPlanCancelled}
        upgrade={true}
        getBillingDetails={getBillingDetailsAPI}
        onAccessBillingPortal={onAccessBillingPortal}
      /> */}
      <BillingSummaryModal
        currentPeriodStart={billingData?.current_period_start}
        currentPeriodEnd={billingData?.current_period_end}
        amount={billingData?.plan?.amount}
        currency={billingData?.currency}
        taxRate={
          billingData?.default_tax_rates.length > 0
            ? billingData?.default_tax_rates[0].effective_percentage
            : 18
        }
      />
      <AddCardModal
        getCardDetails={getCardDetails}
        billingStatus={billingData?.status}
        currencyId={billingData?.currency}
      />
    </>
  )
}
