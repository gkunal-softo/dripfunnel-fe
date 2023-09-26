import React from 'react'
import {useIntl} from 'react-intl'
import {CampaignListTableBody} from './CampaignListTableBody'

export const CampaignListTableHead = () => {
  const {formatMessage} = useIntl()
  const tableBodyRow = [
    {
      name: 'Inmail New zeland',
      progress: '70',
      leadsList: '1',
      allLeads: '285',
      acceptance: '0',
      reply: '0',
      createdAt: 'Sep 19, 2023',
    },
    {
      name: 'New Campaign',
      progress: '30',
      leadsList: '1',
      allLeads: '2785',
      acceptance: '41.7',
      reply: '9.1',
      createdAt: 'Sep 17, 2023',
    },
    {
      name: 'New Sequence Campaign',
      progress: '48',
      leadsList: '1',
      allLeads: '255',
      acceptance: '13.2',
      reply: '7.2',
      createdAt: 'Sep 07, 2023',
    },
    {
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
            <tr className='bg-white p-3' style={{color: '#b288d3'}}>
              <th>{formatMessage({id: 'Name'})}</th>
              <th style={{width: '20%'}}>{formatMessage({id: 'List of leads'})}</th>
              <th style={{width: '20%'}}>{formatMessage({id: 'All leads'})}</th>
              <th style={{width: '20%'}}>{formatMessage({id: 'Acceptance rate'})}</th>
              <th style={{width: '20%'}}>{formatMessage({id: 'Reply rate'})}</th>
              <th style={{width: '30%'}}>{formatMessage({id: 'Created'})}</th>
              <th style={{width: '30%'}}>{formatMessage({id: 'Status'})}</th>
            </tr>
          </thead>
          <div className='mt-5'></div>
          {tableBodyRow.map((item, index) => (
            <>
              <CampaignListTableBody
                name={item.name}
                progressPercent={item.progress}
                listOfLeads={item.leadsList}
                allLeads={item.allLeads}
                acceptanceRate={item.acceptance}
                replyRate={item.reply}
                createdAtDate={item.createdAt}
              />
              <div className='mt-5'></div>
            </>
          ))}
        </table>
      </div>
    </>
  )
}
