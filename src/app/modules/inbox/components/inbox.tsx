import React from 'react'
import {useIntl} from 'react-intl'
import {toAbsoluteUrl} from '../../../../_metronic/helpers'
import '../styles/_inbox.scss'

export const Inbox = () => {
  const {formatMessage} = useIntl()

  return (
    <>
      {' '}
      <div className='d-md-flex flex-md-row d-flex flex-column w-100'>
        <div className='settings-profile-container w-75'>
          <div className='card row ms-0'>
            <div className='card-body m-0 p-0'>
              <div className='d-flex justify-content-between p-8 border-bottom-inbox'>
                <div className='mt-2'>
                  {' '}
                  <h1 className='activity-heading text-dark font-size-20 font-weight-600'>
                    {formatMessage({id: 'Inbox'})}
                  </h1>{' '}
                </div>
                <div className='d-flex gap-8 mt-2'>
                  <div className='d-flex gap-1'>
                    <div>
                      <img alt='Logo' src={toAbsoluteUrl('/media/icons/inbox/all_messages.svg')} />
                    </div>
                    <div className='mt-1'>
                      <p>
                        {formatMessage({
                          id: 'All messages',
                        })}
                      </p>
                    </div>
                  </div>
                  <div>
                    <div className='d-flex gap-1'>
                      <div>
                        <img alt='Logo' src={toAbsoluteUrl('/media/icons/inbox/unread.svg')} />
                      </div>
                      <div className='mt-1'>
                        <p>
                          {formatMessage({
                            id: 'Unread',
                          })}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div className='w-100'>
                <div className='w-50'>
                  <input
                    type='text'
                    className='bg-body form-control form-control-flush ps-10 height-36px rounded font-weight-400 text-clrA1 input-background '
                    name='search'
                    placeholder={formatMessage({id: 'Search...'})}
                  />
                </div>
                <div></div>
              </div>
              <div></div>
            </div>
          </div>
        </div>
        <div className='ms-8 settings-profile-container w-25'>
          <div className='card row'>
            <div className='card-body'>
              <h1>jj</h1>
            </div>
          </div>
        </div>
      </div>
    </>
  )
}
