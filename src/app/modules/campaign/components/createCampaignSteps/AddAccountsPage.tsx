import React, {ChangeEvent, useEffect, useState} from 'react'
import {useIntl} from 'react-intl'
import {toAbsoluteUrl} from '../../../../../_metronic/helpers'
import '../../styles/_campaign.scss'
import {toast} from 'react-toastify'
import {getUserList} from '../../../profile/core/_requests'
import {Roles} from '../../../profile/core/_constants'
import {DateTime} from 'luxon'
import {useDateFormat} from '../../../../hooks/useDateFormat'
import {useTimeZone} from '../../../../hooks/useTimeZone'
import {userType} from '../../core/models/_userListType'
import {BasicButton} from '../../../widgets/components/UI/BasicButton'
import {useParams} from 'react-router-dom'
import {updateCampaignDetail, updateCampaignDetails} from '../../core/_requests'
import {useAuth} from '../../../auth'
import {values} from 'lodash'
import {SelectLinkedInAccount} from './SelectLinkedInAccount'

export const AddAccountsPage = ({
  submitStep,
  memberId,
  setMemberId,
}: {
  submitStep: () => void
  memberId: number | undefined
  setMemberId: React.Dispatch<React.SetStateAction<number | undefined>>
}) => {
  const {formatMessage} = useIntl()

  // useStates
  const [userList, setUserList] = useState<userType[]>([])
  const {campaignId} = useParams()
  const getUsersList = async () => {
    try {
      const {
        data: {success, data, errors},
      } = await getUserList()
      if (success) {
        setUserList(data)
      } else {
        errors.forEach((error: string) => {
          toast.error(formatMessage({id: error}))
        })
      }
    } catch (err) {
      console.log(err)
    }
  }
  useEffect(() => {
    getUsersList()
  }, [])

  const updateCampaignData = async () => {
    try {
      if (campaignId) {
        const campaignValue = parseInt(campaignId, 10)
        const {
          data: {success, errors, data},
        } = await updateCampaignDetail(campaignValue, +memberId!)
        if (success) {
          submitStep()
          toast.success(formatMessage({id: 'Account selected successfully'}))
        } else {
          errors.forEach((error: string) => {
            toast.error(formatMessage({id: error}))
          })
        }
      } else {
        toast.error(formatMessage({id: 'Campaign id not found'}))
      }
    } catch (error: any) {
      console.log(error)
    }
  }

  const handleSelectChangeMemberId = (value: any) => {
    setMemberId(value.toString())
  }
  return (
    <>
      <div className='card row w-100'>
        <div className='card-body'>
          <div className='row d-flex'>
            <div className='col-md-6 col-12'>
              <h4 className='card-label fs-5'>
                {formatMessage({id: 'Select Your Linkedin Account'})}
              </h4>
            </div>
          </div>

          {userList.map(
            (user: any) =>
              user.role === Roles.OWNER && (
                <div className='mb-4 Template-Card-Wrapper'>
                  <div className='w-100 d-flex flex-column'>
                    <div className='d-flex flex-row justify-content-between m-8'>
                      <div className='d-flex flex-row'>
                        <img
                          src={toAbsoluteUrl('/media/icons/duotune/general/Leads.svg')}
                          alt='No Image'
                          height='55px'
                          width='55px'
                        />
                        <div className='d-flex flex-center ms-3'>
                          <span className='text-dark fw-bold fs-6'>nikita</span>
                        </div>
                      </div>
                      <div className='my-3'>
                        <div className='d-flex justify-content-md-start mb-0'>
                          <img
                            className='me-2'
                            src={toAbsoluteUrl('/media/icons/investor/user_with_bg.svg')}
                            height='16px'
                            width='16px'
                          />
                          <span className='fw-bold font-size-14 font-weight-600'>
                            {formatMessage({id: 'Leads'})}
                          </span>
                        </div>
                        <span className='font-size-12 font-weight-400 text-muted'>
                          {formatMessage({id: 'All leads'})}
                        </span>
                      </div>
                      \
                    </div>
                  </div>
                </div>
              )
          )}
          {/* <div className='row'>
            <div className='col-12'>
              <div className='table table-responsive custom-table mt-4'>
                <table className='w-100'>
                  <thead>
                    <tr className='custom-thead font-size-12 font-weight-400'>
                      <td className='pb-4'>{formatMessage({id: 'Name'})}</td>
                      <td className='pb-4'>{formatMessage({id: 'Role'})}</td>
                      <td className='pb-4'>{formatMessage({id: 'Email Address'})}</td>
                    </tr>
                  </thead>

                  <tbody className='font-size-13 font-weight-400 custom-tbody-account'>
                    {userList &&
                      userList.map(
                        (user: any) =>
                          user.role === Roles.OWNER && (
                            <>
                              <tr key={user?.id}>
                                <td className='pt-5 pb-3 min-w-175px d-flex'>
                                  <div className='form-check form-check-inline pt-4 m-0'>
                                    <input
                                      className='form-check-input radio-button me-3'
                                      type='radio'
                                      name='inlineRadioOptions'
                                      id={`inlineRadio_${user?.userId}`}
                                      value={user.userId}
                                      onChange={(e) => handleSelectChangeMemberId(e.target.value)}
                                      defaultChecked={memberId === user?.userId}
                                    />
                                  </div>
                                  <div className='pt-4'>
                                    {user?.firstName} {user?.lastName}
                                  </div>
                                </td>
                                <td className='min-w-175px pt-6'> {user?.role}</td>
                                <td className=' min-w-250px pt-6'> {user?.email}</td>
                              </tr>
                            </>
                          )
                      )}
                    {userList &&
                      userList.map(
                        (user: any) =>
                          user.role !== Roles.OWNER && (
                            <>
                              <tr>
                                <td className='pt-5 pb-3 min-w-175px d-flex'>
                                  <div className='form-check form-check-inline pt-4 m-0'>
                                    <input
                                      className='form-check-input radio-button me-3'
                                      type='radio'
                                      name='inlineRadioOptions'
                                      id={`inlineRadio_${user?.userId}`}
                                      value={user.userId}
                                      onChange={(e) => handleSelectChangeMemberId(e.target.value)}
                                      defaultChecked={memberId === user?.userId}
                                    />
                                  </div>
                                  <div className='pt-4'>
                                    {user?.firstName} {user?.lastName}
                                    {}
                                  </div>
                                </td>
                                <td className=' min-w-175px pt-6'> {user?.role}</td>
                                <td className=' min-w-250px pt-6'> {user?.email}</td>
                              </tr>
                            </>
                          )
                      )}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
          <div className='d-flex flex-stack pt-5'>
            <div className='d-flex gap-6 justify-content-end w-100'>
              <BasicButton
                buttonText={formatMessage({id: 'Next'})}
                onClick={() => updateCampaignData()}
                height='40px'
                border='1px solid var(--orange-color)'
                color='var(--orange-color)'
                textColor='white'
                minWidth={75}
                hoverColor='var(--orange-hover-color)'
              />
            </div>
          </div> */}
        </div>
      </div>
    </>
  )
}
