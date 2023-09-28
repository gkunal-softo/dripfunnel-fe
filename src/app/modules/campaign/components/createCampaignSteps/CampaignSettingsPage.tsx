import React from 'react'
import '../../styles/_campaign.scss'
import { useIntl } from 'react-intl'
import { FilterForLeads } from './FilterForLeads'

export const CampaignSettingsPage = () => {
    const {formatMessage} = useIntl()
  return (
    <>
    <div className='card row'>
        <div className='card-body'>
          <div>
            <div>
              <h4 className='card-label'>
                {formatMessage({id: 'You are Done!'})}
              </h4>
            </div>

            <div className='row mt-4 mb-4'>
              <div className='col-md-6 w-50'>
                <div className='d-flex justify-content-start gap-3 summary-box p-4'>
                    <label className='w-100'>{formatMessage({id: 'Campaign Name'})}</label>
                    <div className='ms-5'>Test</div>
                </div>
                <div className='d-flex justify-content-start gap-3 summary-box p-4'>
                    <label className='w-100'>{formatMessage({id: 'Leads'})}</label>
                    <div className='ms-5'>250</div>
                </div>
                <div className='d-flex justify-content-start gap-3 summary-box p-4'>
                    <label className='w-100'>{formatMessage({id: 'Start Time'})}</label>
                    <div className='ms-5'>10:00AM</div>
                </div>
                <div className='d-flex justify-content-start gap-3 summary-box p-4'>
                    <label className='w-100'>{formatMessage({id: 'End time'})}</label>
                    <div className='ms-5'>05:00 PM</div>
                </div>
                <div className='d-flex justify-content-start gap-3 summary-box p-4'>
                    <label className='w-100'>{formatMessage({id: 'TimeZone'})}</label>
                    <div className='ms-5'>(UTC-04:30) Caracas</div>
                </div>
                <div className='d-flex justify-content-start gap-3 summary-box p-4'>
                    <label className='w-100'>{formatMessage({id: 'Workflow'})}</label>
                    <div className='ms-5'>Template 3</div>
                </div>
                <div className='d-flex justify-content-start gap-3 summary-box p-4'>
                    <label className='w-100'>{formatMessage({id: 'Account'})}</label>
                    <div className='ms-5'>Samridhi Kumari</div>
                </div>
              </div>
              <div className='col-md-6 w-50'>
               <FilterForLeads/>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  )
}
