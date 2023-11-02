import React, {useEffect, useState} from 'react'
import addImg from '../../../../../_metronic/assets/images/images/campaigns-step.png'
import {useIntl} from 'react-intl'
import '../../styles/_campaign.scss'
import {AddLeadsModal} from '../view/AddLeadsModal'
import {CreateLeadList} from '../../core/_requests'
import {leadListObject} from '../../core/_models'
import {toast} from 'react-toastify'
import {useNavigate, useParams} from 'react-router-dom'
import {getLeadList} from '../../../leads/core/_requests'
import {BasicButton} from '../../../widgets/components/UI/BasicButton'
import {Spinner} from '../../../widgets/components/General/Spinner'
import {ToolTipUI} from '../../../widgets/components/UI/ToolTipUI'
import {LeadList} from '../singleCampaignPage/LeadList'

export const AddLeadsPage = ({submitStep}: {submitStep: any}) => {
  const {formatMessage} = useIntl()
  const [leadlist, setLeadList] = useState<leadListObject[]>([])
  const [leadListLoader, setleadListLoader] = useState<boolean>(false)
  const [openLeadsModal, setOpenLeadsModal] = useState<boolean>(false)
  const [leadListName, setleadListName] = useState<boolean>(false)
  const [linkedinUrlFormat, setLinkedinUrlFormat] = useState<boolean>(false)
  const [name, setName] = useState<string>('')
  const [linkedInURL, setLinkedInURL] = useState<string>('')
  const {campaignId} = useParams()
  const navigate = useNavigate()
  const [loader, setLoader] = useState<boolean>()
  const [leadListCount, setLeadListCount] = useState<number>()
  const [validInput, setValidInput] = useState<boolean>(false)

  const getAllLeadList = async () => {
    try {
      setLoader(true)
      if (campaignId) {
        const campaignIdAsNumber = parseInt(campaignId, 10)
        const {
          data: {success, errors, data},
        } = await getLeadList(campaignIdAsNumber)
        if (success) {
          setLeadList(data)
          setLeadListCount(data.length)
        } else {
          errors.forEach((error: string) => {
            toast.error(formatMessage({id: error}))
          })
        }
      }
      setLoader(false)
    } catch (error: any) {
      setLoader(false)
      console.log(error)
    }
  }

  // const checkInput = async () => {
  //   const linkedInRegex = /^https:\/\/www\.linkedin\.com\/.*/
  //   if (name.trim() !== '' && linkedInRegex.test(linkedInURL)) {
  //     setValidInput(true)
  //     setleadListName(false)
  //     setLinkedinUrlFormat(false)
  //     return true
  //   } else if (name.trim() === '' && linkedInRegex.test(linkedInURL)) {
  //     setleadListName(true)
  //     setLinkedinUrlFormat(false)
  //   } else if (!linkedInRegex.test(linkedInURL) && name.trim() !== '') {
  //     setLinkedinUrlFormat(true)
  //     setleadListName(false)
  //   } else {
  //     setValidInput(false)
  //     setleadListName(true)
  //     setLinkedinUrlFormat(true)
  //     return false
  //   }
  // }

  // const handleCreateLeadList = async () => {
  //   try {
  //     setleadListLoader(true)
  //     const isValidInput = await checkInput()
  //     if (campaignId && isValidInput) {
  //       const campaignValue = parseInt(campaignId, 10)
  //       const {
  //         data: {success, errors, data},
  //       } = await CreateLeadList(name, linkedInURL, campaignValue)
  //       if (success) {
  //         setleadListLoader(false)
  //         getAllLeadList()
  //         toast.success(formatMessage({id: 'Lead List Created successfully'}))
  //         setOpenLeadsModal(false)
  //         setLinkedInURL('')
  //         setName('')
  //       } else {
  //         setleadListLoader(false)
  //         errors.forEach((error: string) => {
  //           toast.error(formatMessage({id: error}))
  //         })
  //       }
  //     } else {
  //       setleadListLoader(false)
  //     }
  //   } catch (err) {
  //     setleadListLoader(false)
  //     console.log(err)
  //   }
  // }

  useEffect(() => {
    getAllLeadList()
  }, [])

  return (
    <>
      {loader ? (
        <Spinner />
      ) : (
        <>
          {' '}
          <div className='p-8 w-100'>
            <div className='d-flex flex-row w-100'>
              <div className='col-12'>
                <div className='d-flex justify-content-between'>
                  <div>
                    <div>
                      <span className='font-size-20 font-weight-600 mt-2'>
                        {formatMessage({id: 'Test campaign'})}
                      </span>
                      <span className='ms-1'>
                        <ToolTipUI
                          tooltipText={formatMessage({id: 'GLOBAL.TOOLTIP.CAMPAIGNS.ADD_LEADS'})}
                        />
                      </span>
                    </div>
                    <span className='font-size-14 font-weight-400'>
                      {' '}
                      {formatMessage({
                        id: ' A campaign is a series of steps related to processing data. It is similar to the closely related concept of a business process.',
                      })}
                    </span>
                    <div className='mt-5'>
                      <span className='font-size-14 font-weight-400 text-black-50'>
                        {formatMessage({id: 'Home - Campaign'})}
                      </span>
                      <span className='font-size-14 font-weight-500 fw-bold '>
                        {' '}
                        {formatMessage({id: '- Test campaign'})}
                      </span>
                    </div>
                  </div>
                  <div>
                    <BasicButton
                      buttonText={formatMessage({id: 'Add leads'})}
                      onClick={() => setOpenLeadsModal(true)}
                      height='40px'
                      border='1px solid var(--orange-color)'
                      color='var(--orange-color)'
                      textColor='white'
                      padding='12px 24px'
                      minWidth={100}
                      hoverColor='var(--orange-hover-color)'
                    />
                  </div>
                </div>
                {leadlist.length !== 0 && (
                  <div className='mt-8'>
                    {leadlist?.map((lead: leadListObject) => (
                      <LeadList
                        key={lead.leadListId}
                        lead={lead}
                        campaignId={campaignId}
                        getListOfList={getAllLeadList}
                        leadListCount={leadListCount}
                      ></LeadList>
                    ))}
                  </div>
                )}
                {leadlist.length === 0 && (
                  <div className='add-leads-container ms-15'>
                    <img src={addImg} height='280px' width='290px' />
                    <p className='fw-bold mt-11 font-weight-600 font-size-14'>
                      {formatMessage({id: 'Add new campaign'})}
                    </p>
                  </div>
                )}
              </div>
            </div>
            <div className='d-flex flex-stack pt-10'>
              <div className='d-flex gap-6 justify-content-end w-100'>
                <BasicButton
                  buttonText={formatMessage({id: 'Discard'})}
                  onClick={() => navigate('/campaigns')}
                  height='40px'
                  border='1px solid #4776E6'
                  color='white'
                  textColor='#4776E6'
                  padding='12px 24px'
                  minWidth={100}
                />
                <BasicButton
                  buttonText={formatMessage({id: 'Save'})}
                  onClick={submitStep}
                  height='40px'
                  border='1px solid var(--orange-color)'
                  color='var(--orange-color)'
                  textColor='white'
                  disabled={leadlist.length <= 0}
                  minWidth={75}
                  hoverColor='var(--orange-hover-color)'
                />
              </div>
            </div>
          </div>
          {/* <AddLeadsModal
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
          /> */}
          <AddLeadsModal
            openLeadsModal={openLeadsModal}
            setOpenLeadsModal={setOpenLeadsModal}
            leadListLoader={leadListLoader}
            linkedInURL={linkedInURL}
            setLinkedInURL={setLinkedInURL}
            name={name}
            setName={setName}
            leadListName={leadListName}
            setleadListName={setleadListName}
            linkedinUrlFormat={linkedinUrlFormat}
            setLinkedinUrlFormat={setLinkedinUrlFormat}
            setleadListLoader={setleadListLoader}
            campaignId={campaignId}
            getAllLeadList={getAllLeadList}
          />
        </>
      )}
    </>
  )
}
