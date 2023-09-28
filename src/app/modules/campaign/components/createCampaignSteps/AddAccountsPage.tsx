import React from 'react'
import {useIntl} from 'react-intl'
import {toAbsoluteUrl} from '../../../../../_metronic/helpers'
import '../../styles/_campaign.scss'

export const AddAccountsPage = () => {
  const {formatMessage} = useIntl()
  const teamList = [
    {
      id: '0',
      name: 'Samridhi Kumari',
      role: 'owner',
      email: 'd@gmail.com',
      linkedinAccount: 'cde.com',
      lastModified: 'Sep 19, 2023 11:00:02 AM',
    },
    {
      id: '1',
      name: 'Mamata Ingole',
      role: 'admin',
      email: 'c@gmail.com',
      linkedinAccount: 'jkl.com',
      lastModified: 'Sep 10, 2023 02:00:02 PM',
    },
    {
      id: '2',
      name: 'Priya Pal',
      role: 'admin',
      email: 'b@gmail.com',
      linkedinAccount: 'xyz.com',
      lastModified: 'Sep 09, 2023 01:45:02 PM',
    },
    {
      id: '3',
      name: 'Nikita VishwaKarma',
      role: 'user',
      email: 'a@gmail.com',
      linkedinAccount: 'abc.com',
      lastModified: 'Aug 19, 2023 03:30:30 PM',
    },
  ]
  return (
    <>
      <div className='card row'>
        <div className='card-body'>
          <div className='row d-flex'>
            <div className='col-md-6 col-12'>
              <h4 className='card-label fs-5'>
                {formatMessage({id: 'Select Your Linkedin Account'})}
              </h4>
            </div>
          </div>
          <div className='row'>
            <div className='col-12'>
              <div className='table table-responsive custom-table mt-4'>
                <table className='w-100'>
                  <thead>
                    <tr className='custom-thead font-size-12 font-weight-400'>
                      <td></td>
                      <td className='pb-4'>{formatMessage({id: 'Name'})}</td>
                      <td className='pb-4'>{formatMessage({id: 'Role'})}</td>
                      <td className='pb-4'>{formatMessage({id: 'Email Address'})}</td>
                      <td className='pb-4'>{formatMessage({id: 'Account'})}</td>
                      <td className='pb-4'>
                        <div className='d-flex gap-2'>
                          <p>{formatMessage({id: 'Last Modification Date'})}</p>
                          <img
                            src={toAbsoluteUrl('/media/icons/profile/down_arrow.svg')}
                            alt=''
                            width={10}
                            className='mt-2'
                            height={7}
                          />
                        </div>
                      </td>
                      <td className='text-center pb-4'>{formatMessage({id: 'Action'})}</td>
                    </tr>
                  </thead>

                  {teamList.map((user) => (
                    <tbody
                      className='font-size-13 font-weight-400 custom-tbody-account'
                      key={user?.id}
                    >
                      <>
                        <tr>
                          <td className='p-0 m-0'>
                            <div className='form-check form-check-inline pt-4 m-0'>
                              <input
                                className='form-check-input radio-button me-3'
                                type='radio'
                                name='inlineRadioOptions'
                                id='inlineRadio1'
                                value='option1'
                              />
                            </div>
                          </td>
                          <td className='pt-5 pb-3 min-w-175px'>{user?.name}</td>
                          <td className=' min-w-175px'> {user?.role}</td>
                          <td className=' min-w-250px'> {user?.email}</td>
                          <td className=' min-w-250px'>
                            <img
                              className='me-3'
                              src={toAbsoluteUrl('/media/svg/brand-logos/linkedin-2.svg')}
                            />
                            {user?.linkedinAccount}
                          </td>
                          <td className=' min-w-175px'>{user?.lastModified}</td>
                          <td className='text-center text-primary cursor-pointer  min-w-175px'>
                            {formatMessage({id: 'Transfer Ownership'})}
                          </td>
                        </tr>
                      </>
                    </tbody>
                  ))}
                </table>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  )
}
