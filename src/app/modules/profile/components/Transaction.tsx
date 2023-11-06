import React from 'react'
import {useIntl} from 'react-intl'

export const Transaction = ({transactionData}: any) => {
  const {formatMessage} = useIntl()
  return (
    <div className=' table-responsive'>
      <table className='table table-hover campaigns-table'>
        <thead>
          <tr className='bg-white p-3 table-head-text'>
            <th>{formatMessage({id: 'Transaction ID'})}</th>
            <th>{formatMessage({id: 'Description'})}</th>
            <th>{formatMessage({id: 'Amount'})}</th>
            <th>{formatMessage({id: 'Invoice'})}</th>
          </tr>
        </thead>
        <tbody>
          {Array.isArray(transactionData) && (
            <>
              {transactionData.map(
                ({transactionId, amount, description, amountPaid, invoicePdfLink}: any) => (
                  <tr className='bg-white position-relative' key={transactionId}>
                    <td>
                      <p>{transactionId}</p>
                    </td>
                    <td>
                      <p>{description}</p>
                    </td>
                    <td>
                      <p>{amount}</p>
                    </td>
                    <td>
                      <a href={invoicePdfLink}>{transactionId}</a>
                    </td>
                  </tr>
                )
              )}
            </>
          )}
        </tbody>
        <div className='mt-5'></div>
      </table>
      {!Array.isArray(transactionData) && (
        <div>
          <h3 className='w-100 d-flex justify-content-center'>{transactionData}</h3>
        </div>
      )}
    </div>
  )
}
