import React, {useState} from 'react'

import {useIntl} from 'react-intl'
import {Dropdown, OverlayTrigger, Pagination, Table, Tooltip} from 'react-bootstrap'
import '../styles/leads.scss'
const LeadData: any[] = [
  {
    name: 'udit',
    haedline: 'I am peter graffin would you like to have tea??',
    email: 'uditrajputsls@gmail.com',
    location: 'ukanda',
    lastAction: 'No activity yet',
  },
  {
    name: 'udit',
    haedline: 'I am peter graffin would you like to have tea??',
    email: 'uditrajputsls@gmail.com',
    location: 'ukanda',
    lastAction: 'No activity yet',
  },
  {
    name: 'udit',
    haedline:
      'I am peter graffin would you like to have tea?? I am peter graffin would you like to have tea?? I am peter graffin would you like to have tea?? I am peter graffin would you like to have tea?? ',
    email: 'uditrajputsls@gmail.com',
    location: 'ukanda',
    lastAction: 'No activity yet',
  },
]

const LeadTable = () => {
  const paginationItems = []
  const [activePage, setActivePage] = useState(1)
  const GET_FILE_URL = ''
  const [totalPages, setTotalPages] = useState<number>()
  for (let number = 1; number <= totalPages!; number++) {
    paginationItems.push(
      <Pagination.Item
        key={number}
        active={number === activePage}
        onClick={() => setActivePage(number)}
        style={{padding: '1px'}}
      >
        {number}
      </Pagination.Item>
    )
  }

  const {formatMessage} = useIntl()
  return (
    <>
      <div className='laeds-container'>
        <div className='card row'>
          <div className='card-body'>
            <div className='table table-responsive h-100'>
              <Table className='w-100'>
                <thead className='custom-thead'>
                  <tr className='font-size-12 font-weight-400 table-row'>
                    <td className='min-w-100px'>{formatMessage({id: 'Name'})}</td>
                    <td className='min-w-100px'>{formatMessage({id: 'Headline'})}</td>
                    <td className='min-w-100px'>{formatMessage({id: 'Emails'})}</td>
                    <td className='min-w-100px'>{formatMessage({id: 'Location'})}</td>
                    <td className='min-w-100px'>{formatMessage({id: 'Last action'})}</td>
                  </tr>
                </thead>
                <tbody>
                  {LeadData.map((lead: any) => (
                    <tr className='table-tbody-row' key={lead?.name}>
                      <td>{lead?.name ? lead?.name : '-'}</td>
                      <td>
                        <OverlayTrigger
                          placement='bottom'
                          overlay={
                            <Tooltip id='tooltip'>
                              <p className='m-0'>{lead?.haedline}</p>
                            </Tooltip>
                          }
                        >
                          <span className='font-color customTruncate'>{lead.haedline}</span>
                        </OverlayTrigger>
                      </td>
                      <td>
                        <OverlayTrigger
                          placement='bottom'
                          overlay={
                            <Tooltip id='tooltip'>
                              <p className='m-0'>{lead?.email}</p>
                            </Tooltip>
                          }
                        >
                          <span className='font-color'>{lead.email}</span>
                        </OverlayTrigger>
                      </td>
                      <td>{lead.location}</td>
                      <td>
                        <OverlayTrigger
                          placement='bottom'
                          overlay={
                            <Tooltip id='tooltip'>
                              <p className='m-0'>{`Send Count: ${
                                lead?.sendCount && lead?.sendCount
                              }, Open Count: ${lead?.openCount && lead?.openCount}`}</p>
                            </Tooltip>
                          }
                        >
                          <span className='font-color'>{lead.lastAction}</span>
                        </OverlayTrigger>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </Table>
              <div className='d-flex justify-content-end'>
                <Pagination>
                  <Pagination.Prev
                    disabled={activePage === 1}
                    onClick={() => setActivePage(activePage - 1)}
                    style={{padding: '1px'}}
                  />
                  {paginationItems}
                  <Pagination.Next
                    disabled={activePage === totalPages}
                    onClick={() => setActivePage(activePage + 1)}
                    style={{padding: '1px'}}
                  />
                </Pagination>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  )
}

export default LeadTable
