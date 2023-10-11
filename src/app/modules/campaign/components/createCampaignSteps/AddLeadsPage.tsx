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

export const AddLeadsPage = ({stepper, submitStep}: {stepper: any; submitStep: any}) => {
  const {formatMessage} = useIntl()
  const [leadlist, setLeadList] = useState<leadListObject[]>([])
  const [leadListLoader, setleadListLoader] = useState<boolean>(false)
  const [openLeadsModal, setOpenLeadsModal] = useState<boolean>(false)
  const [validInput, setValidInput] = useState<boolean>(false)
  const [name, setName] = useState<string>('')
  const [linkedInURL, setLinkedInURL] = useState<string>('')
  const {campaignId} = useParams()
  const navigate = useNavigate()
  const [isDisable, setIsDisable] = useState<boolean>(true)

  const checkInput = async () => {
    const linkedInRegex = /^https:\/\/www\.linkedin\.com\/.*/
    if (name.trim() !== '' && linkedInRegex.test(linkedInURL)) {
      setValidInput(true)
      return true
    } else {
      setValidInput(false)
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
          setIsDisable(false)
          // setLeadList(data)
          getAllLeadList()
          toast.success(formatMessage({id: 'Lead List Created successfully'}))
          setOpenLeadsModal(false)
        } else {
          setleadListLoader(false)
          errors.forEach((error: string) => {
            toast.error(formatMessage({id: error}))
          })
        }
      } else {
        setleadListLoader(false)
        toast.error(formatMessage({id: 'something went wrong'}))
      }
    } catch (err) {
      setleadListLoader(false)
      console.log(err)
    }
  }

  const getAllLeadList = async () => {
    try {
      if (campaignId) {
        const campaignIdAsNumber = parseInt(campaignId, 10)
        const {
          data: {success, errors, data},
        } = await getLeadList(campaignIdAsNumber)
        if (success) {
          setLeadList(data)
        }
      }
    } catch (error: any) {
      console.log(error)
    }
  }

  useEffect(() => {
    getAllLeadList()
  }, [])

  return (
    <>
      <div className='flex-xl-row flex-row-fluid mx-5'>
        <div>
          <h5>{formatMessage({id: 'Lists of leads'})}</h5>
        </div>
        {leadlist.length === 0 ? (
          <div className='add-leads-container'>
            <img className='rounded-circle' src={addImg} height='180px' width='180px' />
            <p className='fw-bold mt-11'>
              {formatMessage({id: 'Add leads from linkedin to this campaign'})}
            </p>
            <button className='btn mt-5 add-leads-btn' onClick={() => setOpenLeadsModal(true)}>
              {formatMessage({id: 'Add leads'})}
            </button>
          </div>
        ) : (
          <>
            {leadlist.map((lead: any) => (
              <h1>{lead.name}</h1>
            ))}
          </>
        )}
        {/* <div className='d-flex flex-stack pt-10'>
          <div className='d-flex gap-6 justify-content-end w-100'>
            <button
              type='button'
              className='border border-primary btn text-primary w-md-auto w-50 font-size-13 cursor-pointer'
              onClick={() => navigate('/campaigns')}
            >
              {formatMessage({id: 'Discard'})}
            </button>

            <button
              type='button'
              className='btn btn-lg btn-primary w-md-auto w-50 font-size-13 cursor-pointer'
              onClick={submitStep}
              // disabled={isDisable}
            >
              <span className='indicator-label font-size-13 p-0'>
                {formatMessage({id: 'Save changes'})}
              </span>
            </button>
          </div>
        </div> */}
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
      />
    </>
  )
}
