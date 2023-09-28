import React from 'react'
import '../../styles/_campaign.scss';
import {useIntl} from 'react-intl'
import { FilterForLeads } from '../createCampaignSteps/FilterForLeads';

export const SettingsAnalyticsPage = () => {
    const {formatMessage} = useIntl()
  return (
    <>
    <div className='card row'>
        <div className='card-body'>
          <div>
            <div className='row mb-4'>
              <div className='col-md-6 w-50 mt-5'>
                <div className='d-flex justify-content-start gap-3  p-4'>
                    <label className='w-100'>{formatMessage({id: 'Campaign Name'})}</label>
                    <input type='text' value='Test' className='change-value-box'/>
                </div>
                <div className='d-flex justify-content-start gap-3  p-4'>
                    <label className='w-100'>{formatMessage({id: 'Leads'})}</label>
                    <input type='text' value='250' className='change-value-box'/>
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
