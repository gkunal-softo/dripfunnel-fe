import React, {useEffect, useState} from 'react'
import {useIntl} from 'react-intl'
import {toAbsoluteUrl} from '../../../../../_metronic/helpers'
import '../../styles/_campaign.scss'
import {getLeadList} from '../../../leads/core/_requests'
import {useParams} from 'react-router-dom'
import {toast} from 'react-toastify'
import {Spinner} from '../../../widgets/components/General/Spinner'
import {BasicButton} from '../../../widgets/components/UI/BasicButton'
import {AddLeadsModal} from '../view/AddLeadsModal'
import {CreateLeadList} from '../../core/_requests'
import {CampaignDropdown} from '../CampaignDropdown'
import OutsideClickHandler from 'react-outside-click-handler'

export const AudiencePageAnalytics = ({
  leadListCountValue,
}: {
  leadListCountValue: number | undefined
}) => {
  const {formatMessage} = useIntl()
  const [leadList, setLeadList] = useState([])
  const {campaignId} = useParams()
  const [loader, setLoader] = useState<boolean>()
  const [openLeadsModal, setOpenLeadsModal] = useState<boolean>(false)
  const [leadListLoader, setleadListLoader] = useState<boolean>(false)
  const [name, setName] = useState<string>('')
  const [linkedInURL, setLinkedInURL] = useState<string>('')
  const [validInput, setValidInput] = useState<boolean>(false)
  const [leadListName, setleadListName] = useState<boolean>(false)
  const [linkedinUrlFormat, setLinkedinUrlFormat] = useState<boolean>(false)
  const [isOpenLeadOptions, setIsOpenLeadOptions] = useState<boolean>(false)
  const [openLeadsDeleteModal, setOpenLeadsDeleteModal] = useState<number | null>(null)
  const [leadListCount, setLeadListCount] = useState<number>()

  const getListOfList = async () => {
    try {
      setLoader(true)
      if (campaignId) {
        const campaignValue = parseInt(campaignId, 10)
        const {
          data: {success, errors, data},
        } = await getLeadList(campaignValue)
        if (success) {
          setLeadList(data)
          setLeadListCount(data.length)
          setLoader(false)
        } else {
          setLoader(false)
          errors.forEach((error: string) => {
            toast.error(formatMessage({id: error}))
          })
        }
      } else {
        toast.error(formatMessage({id: 'Campaign id not found'}))
      }
    } catch (error: any) {
      setLoader(false)
      console.log(error)
    }
  }
  const checkInput = async () => {
    const linkedInRegex = /^https:\/\/www\.linkedin\.com\/.*/
    if (name.trim() !== '' && linkedInRegex.test(linkedInURL)) {
      setValidInput(true)
      setleadListName(false)
      setLinkedinUrlFormat(false)
      return true
    } else if (name.trim() === '' && linkedInRegex.test(linkedInURL)) {
      setleadListName(true)
      setLinkedinUrlFormat(false)
    } else if (!linkedInRegex.test(linkedInURL) && name.trim() !== '') {
      setLinkedinUrlFormat(true)
      setleadListName(false)
    } else {
      setValidInput(false)
      setleadListName(true)
      setLinkedinUrlFormat(true)
      return false
    }
  }
  const handleCreateLeadList = async () => {
    try {
      setleadListLoader(true)
      const isValidInput = await checkInput()
      if (campaignId && isValidInput) {
        const campaignValue = parseInt(campaignId, 10)
        const {
          data: {success, errors, data},
        } = await CreateLeadList(name, linkedInURL, campaignValue)
        if (success) {
          setleadListLoader(false)
          getListOfList()
          toast.success(formatMessage({id: 'Lead List Created successfully'}))
          setOpenLeadsModal(false)
          setName('')
          setLinkedInURL('')
        } else {
          setleadListLoader(false)
          errors.forEach((error: string) => {
            toast.error(formatMessage({id: error}))
          })
        }
      } else {
        setleadListLoader(false)
        toast.error(formatMessage({id: 'Campaign id not found'}))
      }
    } catch (err) {
      setleadListLoader(false)
      console.log(err)
    }
  }

  useEffect(() => {
    getListOfList()
  }, [])

  useEffect(() => {
    if (leadListCountValue) {
      setLeadListCount(leadListCountValue)
    }
  }, [leadListCountValue])

  const handleOutsideClick = (lead: any) => {
    if (openLeadsDeleteModal === lead.leadListId) {
      setOpenLeadsDeleteModal(null)
    }
  }

  const handleClick = (lead: any) => {
    if (openLeadsDeleteModal === null) {
      setOpenLeadsDeleteModal(lead.leadListId)
    } else {
      setOpenLeadsDeleteModal(null)
    }
  }

  return (
    <>
      {loader ? (
        <Spinner />
      ) : (
        <>
          <div className='w-100 bg-white p-5 d-flex justify-content-between'>
            <h4>{formatMessage({id: 'Lists of Leads'})}</h4>
            <BasicButton
              buttonText={formatMessage({id: 'Add Leads'})}
              height='44px'
              onClick={() => setOpenLeadsModal(true)}
              border='1px solid #ff8f55'
              color='#ff8f55'
              textColor='white'
              padding='12px 24px'
            />
          </div>
          <div className='table-responsive'>
            <table className='table table-hover campaigns-table'>
              <tbody className=''>
                {leadList &&
                  leadList.map((lead: any) => (
                    <tr className='bg-white position-relative' key={lead.leadListId}>
                      <td>
                        <div className='d-flex justify-content-md-start  align-items-center'>
                          <img
                            className='me-3 rounded-circle'
                            src={toAbsoluteUrl('/media/icons/investor/dummy_profile_user.svg')}
                            height='55px'
                            width='55px'
                          />
                          <div>
                            {' '}
                            <p className='table-body-dynamic-text'>{lead?.name}</p>
                          </div>
                        </div>
                      </td>
                      <td>
                        <div className='d-flex justify-content-md-start mb-0'>
                          <img
                            className='me-2'
                            src={toAbsoluteUrl(
                              '/media/icons/investor/user_icon_with_background.svg'
                            )}
                            height='20px'
                            width='20px'
                          />
                          <p className='fw-bold table-body-dynamic-text'>{lead?.LeadsCount}</p>
                        </div>
                        <p className='mt-n2 table-body-fix-text'>
                          {formatMessage({id: 'All leads'})}
                        </p>
                      </td>
                      <td className='w-25'>
                        <div className='d-flex justify-content-md-start'>
                          <img
                            className='me-3 rounded-circle'
                            src={toAbsoluteUrl('/media/icons/investor/dummy_profile_user.svg')}
                            height='55px'
                            width='55px'
                          />
                          <div>
                            {' '}
                            <p>
                              {formatMessage({id: 'Retreived from'})}
                              <span className='table-body-dynamic-text'>
                                {formatMessage({id: ' URLs'})}
                              </span>
                            </p>
                            <p className='mt-n3 table-body-dynamic-text'>
                              {formatMessage({id: 'View report'})}
                            </p>
                          </div>
                        </div>
                      </td>
                      <td>
                        <p className='fw-bold'>0%</p>
                        <p className='mt-n2 table-body-fix-text'>
                          {formatMessage({id: 'Acceptance rate'})}
                        </p>
                      </td>
                      <td>
                        <p className='fw-bold'>0%</p>
                        <p className='mt-n2 table-body-fix-text'>
                          {formatMessage({id: 'Reply rate'})}
                        </p>
                      </td>
                      <td>
                        <div className='d-flex'>
                          <div>
                            <p className='table-body-fix-text'>Sep 28, 2023</p>

                            <p className='mt-n2 table-body-fix-text'>
                              {formatMessage({id: 'Creation Date'})}
                            </p>
                          </div>
                          <div>
                            <OutsideClickHandler onOutsideClick={() => handleOutsideClick(lead)}>
                              <span onClick={() => handleClick(lead)}>
                                <img
                                  className='ms-2 mt-4'
                                  src={toAbsoluteUrl('/media/icons/investor/threeDots.svg')}
                                />
                              </span>
                              <CampaignDropdown
                                key={lead.leadListId}
                                isOpenCampaignOptions={openLeadsDeleteModal === lead.leadListId}
                                campaignId={+campaignId!}
                                leadListId={lead.leadListId}
                                textMessage={formatMessage({
                                  id: 'Are you sure you want to delete this leadlist?',
                                })}
                                headingMessage={formatMessage({
                                  id: 'Delete Leadlist',
                                })}
                                getCampaignsList={getListOfList}
                                leadListCount={leadListCount}
                                setOpenLeadsDeleteModal={setOpenLeadsDeleteModal}
                              />
                            </OutsideClickHandler>
                          </div>
                        </div>
                      </td>
                    </tr>
                  ))}
              </tbody>
            </table>
          </div>
          <div className='d-flex justify-content-start p-5'>
            <div className='dropdown-text'>{formatMessage({id: 'View:'})}</div>
            <div className='mt-n3 ms-4 custom-dropdown'>
              <select className='form-select form-select-solid form-select-lg bg-white'>
                <option value=''>{formatMessage({id: '10'})}</option>
                <option value=''>{formatMessage({id: '25'})}</option>
                <option value=''>{formatMessage({id: '50'})}</option>
                <option value=''>{formatMessage({id: '75'})}</option>
                <option value=''>{formatMessage({id: '100'})}</option>
              </select>
            </div>
          </div>
          <AddLeadsModal
            openLeadsModal={openLeadsModal}
            setOpenLeadsModal={setOpenLeadsModal}
            handleCreateLeadList={handleCreateLeadList}
            leadListLoader={leadListLoader}
            linkedInURL={linkedInURL}
            setLinkedInURL={setLinkedInURL}
            name={name}
            setName={setName}
            leadListName={leadListName}
            setleadListName={setleadListName}
            linkedinUrlFormat={linkedinUrlFormat}
            setLinkedinUrlFormat={setLinkedinUrlFormat}
          />
        </>
      )}
    </>
  )
}
