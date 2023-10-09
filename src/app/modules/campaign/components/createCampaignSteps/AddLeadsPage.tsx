import React, {useState} from 'react'
import addImg from '../../../../../_metronic/assets/images/images/data-room-step-img.png'
import {useIntl} from 'react-intl'
import '../../styles/_campaign.scss'
import {AddLeadsModal} from '../view/AddLeadsModal'
import {CreateLeadList} from '../../core/_requests'
import {leadListObject} from '../../core/_models'
import {toast} from 'react-toastify'
import {useParams} from 'react-router-dom'

export const AddLeadsPage = () => {
  const {formatMessage} = useIntl()
  const [leadlist, setLeadList] = useState<leadListObject>()
  const [leadListLoader, setleadListLoader] = useState<boolean>(false)
  const [openLeadsModal, setOpenLeadsModal] = useState<boolean>(false)
  const [validInput, setValidInput] = useState<boolean>(false)
  const [name, setName] = useState<string>('')
  const [linkedInURL, setLinkedInURL] = useState<string>('')
  const {campaignId} = useParams()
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
          setLeadList(data)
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

  return (
    <>
      <div className='flex-xl-row flex-row-fluid mx-5'>
        <div>
          <h5>{formatMessage({id: 'Lists of leads'})}</h5>
        </div>
        <div className='add-leads-container'>
          <img className='rounded-circle' src={addImg} height='180px' width='180px' />
          <p className='fw-bold mt-11'>
            {formatMessage({id: 'Add leads from linkedin to this campaign'})}
          </p>
          <button className='btn mt-5 add-leads-btn' onClick={() => setOpenLeadsModal(true)}>
            {formatMessage({id: 'Add leads'})}
          </button>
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
