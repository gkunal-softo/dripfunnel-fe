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
import {dateConvert} from '../../core/models/_dateConvert'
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
          <div className='px-8 pt-8'>
            <div className='w-100 bg-white d-flex justify-content-between'>
              <h4>{formatMessage({id: 'Lists of Leads'})}</h4>
              <BasicButton
                buttonText={formatMessage({id: 'Add Leads'})}
                height='40px'
                onClick={() => setOpenLeadsModal(true)}
                border='1px solid var(--orange-color)'
                color='var(--orange-color)'
                textColor='white'
                minWidth={100}
                hoverColor='var(--orange-hover-color)'
              />
            </div>
            <div className='py-4'>
              {leadList &&
                leadList.map((lead: any) => {
                  return (
                    <div key={lead.leadId} className='mb-4 Template-Card-Wrapper position-relative'>
                      <div className='w-100 d-flex flex-column'>
                        <div className='d-flex flex-row justify-content-between m-8'>
                          <div className='d-flex flex-row'>
                            <img
                              src={toAbsoluteUrl('/media/icons/duotune/general/user1.svg')}
                              alt='No Image'
                              height='55px'
                              width='55px'
                            />
                            <div className='d-flex flex-center ms-3'>
                              <span className='text-dark fw-bold fs-6'>{lead?.name}</span>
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
                                {lead?.LeadsCount} Leads
                              </span>
                            </div>
                            <span className='font-size-12 font-weight-400 text-muted'>
                              {formatMessage({id: 'All leads'})}
                            </span>
                          </div>
                          <div className='my-3'>
                            <div className='d-flex justify-content-md-start mb-0'>
                              <img
                                className='me-2'
                                src={toAbsoluteUrl('/media/icons/investor/share_icon.svg')}
                                height='20px'
                                width='20px'
                              />
                              <span className='fw-bold font-size-14 font-weight-600 text-decoration-underline'>
                                LinkedIn
                              </span>
                            </div>
                            <span className='font-size-12 font-weight-400 text-muted'>
                              {formatMessage({id: 'Added from'})}
                            </span>
                          </div>
                          <div className='my-3'>
                            <div className='d-flex justify-content-md-start mb-0'>
                              <span className='fw-bold font-size-14 font-weight-600'>
                                {dateConvert(lead?.createdAt)}
                              </span>
                            </div>
                            <span className='font-size-12 font-weight-400 text-muted'>
                              {formatMessage({id: 'Created'})}
                            </span>
                          </div>
                          <div className='my-3'>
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
                      </div>
                    </div>
                  )
                })}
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
