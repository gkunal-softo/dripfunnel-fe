import React from 'react'
import '../../styles/_campaign.scss'
import {AnalyticsRow} from './AnalyticsRow'
import {AnalyticsDataCards} from './AnalyticsDataCards'
import {AnalyticsTabSection} from './AnalyticsTabSection'

export const CampaignAnalyticsSection = () => {
  return (
    <>
      <div className=' table-responsive'>
        <table className='table table-hover campaigns-table p-5'>
          <AnalyticsRow
            key='1'
            name='newYork'
            progressPercent='25'
            listOfLeads='2'
            allLeads='298'
            acceptanceRate='0'
            replyRate='0'
            createdAtDate='Sep 26, 2023'
          />
          <AnalyticsDataCards />
        </table>
      </div>
      <div className='bg-white'>
        <AnalyticsTabSection />
      </div>
    </>
  )
}
