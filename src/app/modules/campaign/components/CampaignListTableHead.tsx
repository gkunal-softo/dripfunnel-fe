import React from 'react'
import {useIntl} from 'react-intl'
import {CampaignListTableBody} from './CampaignListTableBody'
import '../styles/_campaign.scss'
import {campaignObject} from '../core/_models'

export const CampaignListTableHead = ({
  campaignsData,
  getCampaignsList,
}: {
  campaignsData: campaignObject[]
  getCampaignsList: () => void
}) => {
  const {formatMessage} = useIntl()
  const tableBodyRow = [
    {
      campaignId: '0',
      name: 'Inmail New zeland',
      progress: '70',
      leadsList: '1',
      allLeads: '285',
      acceptance: '0',
      reply: '0',
      createdAt: 'Sep 19, 2023',
    },
    {
      campaignId: '1',
      name: 'New Campaign',
      progress: '30',
      leadsList: '1',
      allLeads: '2785',
      acceptance: '41.7',
      reply: '9.1',
      createdAt: 'Sep 17, 2023',
    },
    {
      campaignId: '2',
      name: 'New Sequence Campaign',
      progress: '48',
      leadsList: '1',
      allLeads: '255',
      acceptance: '13.2',
      reply: '7.2',
      createdAt: 'Sep 07, 2023',
    },
    {
      campaignId: '3',
      name: 'text',
      progress: '95',
      leadsList: '4',
      allLeads: '108',
      acceptance: '12.4',
      reply: '0.8',
      createdAt: 'Aug 24, 2023',
    },
  ]

  return (
    <>
      <div className=' table-responsive'>
        <table className='table table-hover campaigns-table'>
          <thead>
            <tr className='bg-white p-3 table-head-text'>
              <th>{formatMessage({id: 'Name'})}</th>
              <th>{formatMessage({id: 'List of leads'})}</th>
              <th>{formatMessage({id: 'All leads'})}</th>
              <th>{formatMessage({id: 'Acceptance rate'})}</th>
              <th>{formatMessage({id: 'Reply rate'})}</th>
              <th>{formatMessage({id: 'Created'})}</th>
              <th>{formatMessage({id: 'Status'})}</th>
            </tr>
          </thead>
          <div className='mt-5'></div>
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
              />
              <div className='mt-5'></div>
            </>
          ))}
        </table>
      </div>
    </>
  )
}
