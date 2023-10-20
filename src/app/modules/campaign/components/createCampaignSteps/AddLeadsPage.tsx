import React, {useEffect, useState} from 'react'
import addImg from '../../../../../_metronic/assets/images/images/data-room-step-img.png'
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

export const AddLeadsPage = ({submitStep}: {submitStep: any}) => {
  const {formatMessage} = useIntl()
  const [leadlist, setLeadList] = useState<leadListObject[]>([])
  const [leadListLoader, setleadListLoader] = useState<boolean>(false)
  const [openLeadsModal, setOpenLeadsModal] = useState<boolean>(false)
  const [validInput, setValidInput] = useState<boolean>(false)
  const [leadListName, setleadListName] = useState<boolean>(false)
  const [linkedinUrlFormat, setLinkedinUrlFormat] = useState<boolean>(false)
  const [name, setName] = useState<string>('')
  const [linkedInURL, setLinkedInURL] = useState<string>('')
  const {campaignId} = useParams()
  const navigate = useNavigate()
  const [loader, setLoader] = useState<boolean>()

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
          getAllLeadList()
          toast.success(formatMessage({id: 'Lead List Created successfully'}))
          setOpenLeadsModal(false)
          setLinkedInURL('')
          setName('')
        } else {
          setleadListLoader(false)
          errors.forEach((error: string) => {
            toast.error(formatMessage({id: error}))
          })
        }
      } else {
        setleadListLoader(false)
      }
    } catch (err) {
      setleadListLoader(false)
      console.log(err)
    }
  }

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
          <div className='flex-xl-row flex-row-fluid mx-5'>
            <div>
              <h5>{formatMessage({id: 'Lists of leads'})}</h5>
            </div>
            {leadlist.length === 0 ? (
              ''
            ) : (
              <>
                {leadlist?.map((lead: any) => (
                  <h4 className='leadList-name'>
                    {lead.name}
                    <br />
                  </h4>
                ))}
              </>
            )}
            <div className='add-leads-container'>
              <img className='rounded-circle' src={addImg} height='180px' width='180px' />
              <p className='fw-bold mt-11'>
                {formatMessage({id: 'Add leads from linkedin to this campaign'})}
              </p>
              <button className='btn mt-5 add-leads-btn' onClick={() => setOpenLeadsModal(true)}>
                {formatMessage({id: 'Add leads'})}
              </button>
            </div>
            <div className='d-flex flex-stack pt-10'>
              <div className='d-flex gap-6 justify-content-end w-100'>
                <BasicButton
                  buttonText={formatMessage({id: 'Discard'})}
                  onClick={() => navigate('/campaigns')}
                  height='44px'
                  border='1px solid #4776E6'
                  color='white'
                  textColor='#4776E6'
                  padding='12px 24px'
                />
                <BasicButton
                  buttonText={formatMessage({id: 'Save Changes'})}
                  onClick={submitStep}
                  height='44px'
                  border='1px solid #ff8f55'
                  color='#ff8f55'
                  textColor='white'
                  padding='12px 24px'
                  disabled={leadlist.length <= 0}
                />
              </div>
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
