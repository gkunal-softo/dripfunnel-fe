import React from 'react'
import {useIntl} from 'react-intl'
import {Table} from 'react-bootstrap'
import '../styles/_activity.scss'
import {PageTitle} from '../../../../../src/_metronic/layout/core/index'

export function Activity() {
    const {formatMessage} = useIntl()
  return (
    <>
    <PageTitle
                // breadcrumbs={<></>}
                description={formatMessage({id: 'Activity'})}
              >
                {formatMessage({id: 'Activity'})}
              </PageTitle>
      <div className='settings-profile-container '>
        <div className='card row'>
           
          <div className='card-body'>
          <div>
                <h1 className='activity-heading fw-bold fs-4 text-dark mb-4'>
                {formatMessage({id: "Today's Usage"})}
                    </h1>
            </div>
            <div className='table table-responsive h-100'>
              <Table className='w-100'>
                <tbody>
                  <tr className='table-tbody-row'>
                    <td>
                    {formatMessage({id: 'Profile Views'})}
                        </td>
                    <td>4/10</td>
                  </tr>
                  <tr className='table-tbody-row'>
                    <td>{formatMessage({id: 'Connection Requests'})}</td>
                    <td>3/10</td>
                  </tr>
                  <tr className='table-tbody-row'>
                    <td>{formatMessage({id: 'Post Likes'})}</td>
                    <td>7/20</td>
                  </tr>
                  <tr className='table-tbody-row'>
                    <td>{formatMessage({id: 'Post Comments'})}</td>
                    <td>3/10</td>
                  </tr>
                  <tr className='table-tbody-row'>
                    <td>{formatMessage({id: 'Messages'})}</td>
                    <td>5/10</td>
                  </tr>
                  <tr className='table-tbody-row'>
                    <td>{formatMessage({id: 'Endorsements'})}</td>
                    <td>6/10</td>
                  </tr>
                </tbody>
              </Table>
            </div>
          </div>
        </div>
      </div>
    </>
  )
}
