import React from 'react'
import {useIntl} from 'react-intl'
import {toAbsoluteUrl} from '../../../../_metronic/helpers'
import '../styles/_inbox.scss'

export const Inbox = () => {
  const {formatMessage} = useIntl()

  const arr = [
    {
      id: 0,
      senderName: 'Erik Johnson',
      user: 'Jim Badger',
      chat: 'Hi Jim, How are you.',
    },
    {
      id: 1,
      senderName: 'Erik Johnson',
      user: 'Jim Badger',
      chat: 'Hi Jim, How are you.',
    },
    {
      id: 2,
      senderName: 'Erik Johnson',
      user: 'Jim Badger',
      chat: 'Hi Jim, How are you.',
    },
    {
      id: 3,
      senderName: 'Erik Johnson',
      user: 'Jim Badger',
      chat: 'Hi Jim, How are you.',
    },
    {
      id: 4,
      senderName: 'Erik Johnson',
      user: 'Jim Badger',
      chat: 'Hi Jim, How are you.',
    },
    {
      id: 5,
      senderName: 'Erik Johnson',
      user: 'Jim Badger',
      chat: 'Hi Jim, How are you.',
    },
    {
      id: 6,
      senderName: 'Erik Johnson',
      user: 'Jim Badger',
      chat: 'Hi Jim, How are you.',
    },
    {
      id: 7,
      senderName: 'Erik Johnson',
      user: 'Jim Badger',
      chat: 'Hi Jim, How are you.',
    },
    {
      id: 8,
      senderName: 'Erik Johnson',
      user: 'Jim Badger',
      chat: 'Hi Jim, How are you.',
    },
    {
      id: 9,
      senderName: 'Erik Johnson',
      user: 'Jim Badger',
      chat: 'Hi Jim, How are you.',
    },
    {
      id: 10,
      senderName: 'Erik Johnson',
      user: 'Jim Badger',
      chat: 'Hi Jim, How are you.',
    },
    {
      id: 11,
      senderName: 'Erik Johnson',
      user: 'Jim Badger',
      chat: 'Hi Jim, How are you.',
    },
    {
      id: 12,
      senderName: 'Erik Johnson',
      user: 'Jim Badger',
      chat: 'Hi Jim, How are you.',
    },
    {
      id: 13,
      senderName: 'Erik Johnson',
      user: 'Jim Badger',
      chat: 'Hi Jim, How are you.',
    },
    {
      id: 14,
      senderName: 'Erik Johnson',
      user: 'Jim Badger',
      chat: 'Hi Jim, How are you.',
    },
  ]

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
              <div className='w-100 d-flex border-bottom-inbox'>
                <div className='profile d-flex flex-column justify-content-center align-items-center'>
                  <input
                    type='text'
                    className='bg-body form-control form-control-flush height-36px rounded font-weight-400 text-clrA1 input-background search-box'
                    name='search'
                    placeholder={formatMessage({id: 'Search'})}
                  />
                </div>

                <div className='d-flex my-5 mx-10'>
                  <img src={toAbsoluteUrl('/media/logos/profile.svg')} alt='like' />
                  <h1 className='font-size-16 font-weight-600 text-black mt-4 ps-2'>
                    {formatMessage({id: 'Mike Jones'})}
                  </h1>
                </div>
              </div>
              <div className='w-100'>
                <div className='chat'>
                  {arr.map((ar: any) => (
                    <div className='border-bottom-inbox'>
                      <div className='d-flex mt-2 justify-content-end me-2'>
                        {' '}
                        <img
                          className='me-2'
                          src={toAbsoluteUrl('/media/icons/investor/linkedin.svg')}
                          height='16px'
                          width='16px'
                        />{' '}
                        <h1 className='font-size-12 font-weight-400 text-black ps-2'>
                          {formatMessage({id: 'Mike Jones'})}
                        </h1>
                      </div>
                      <div className='d-flex justify-content-center mt-3 mb-8'>
                        <div>
                          <img
                            className='me-2'
                            src={toAbsoluteUrl('/media/logos/profile.svg')}
                            height='48px'
                            width='48px'
                          />{' '}
                        </div>
                        <div className='d-flex flex-column'>
                          <h1 className='font-size-14 font-weight-600 text-black ps-2'>
                            {formatMessage({id: 'Mike Jones'})}
                          </h1>
                          <p className='font-size-14 font-weight-400 ps-2'>
                            <span className='text-primary-color'>
                              {formatMessage({id: 'You:'})}
                            </span>
                            <span>{ar.chat}</span>
                          </p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
                <div></div>
              </div>
            </div>
          </div>
        </div>
        <div className='ms-8 settings-profile-container w-25'>
          <div className='card row'>
            <div className='card-body'>
              <div className='d-flex justify-content-center mt-20'>
                <img
                  className='me-2'
                  src={toAbsoluteUrl('/media/logos/profile.svg')}
                  height='94px'
                  width='94px'
                />{' '}
              </div>
              <div className='d-flex flex-column'>
                <div className='d-flex justify-content-center mt-4'>
                  <img
                    className=''
                    src={toAbsoluteUrl('/media/icons/investor/linkedin.svg')}
                    height='16px'
                    width='16px'
                  />{' '}
                  <h1 className='font-size-18 font-weight-600 text-black ps-2'>
                    {formatMessage({id: 'Mike Jones'})}
                  </h1>
                </div>
                <div>
                  <p className='font-size-14 font-weight-400 text-black ps-2 text-center'>
                    {formatMessage({id: 'Content creator, Marketing Strategy'})}
                  </p>
                </div>
              </div>
              <div>
                <div>
                  <p className='font-size-14 font-weight-400 m-0 text-grey-color'>
                    {formatMessage({id: 'Location:'})}
                  </p>
                  <p className='font-size-14 font-weight-400 text-black'>
                    {formatMessage({id: 'India'})}
                  </p>
                </div>
                <div>
                  <p className='font-size-14 font-weight-400 m-0 text-grey-color'>
                    {formatMessage({id: 'Status:'})}
                  </p>
                  <select
                    name=''
                    id=''
                    className=' form-select height-36px d-flex align-items-center font-weight-400 font-size-12 cursor-pointer pb-2 team-dropdown'
                  ></select>
                </div>
                <div className='mt-5'>
                  <p className='font-size-14 font-weight-400 m-0 text-grey-color'>
                    {formatMessage({id: 'Active campaign:'})}
                  </p>
                  <p className='font-size-14 font-weight-400 text-black'>
                    {formatMessage({id: 'Lead Gen: India L2, 1-10'})}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  )
}
