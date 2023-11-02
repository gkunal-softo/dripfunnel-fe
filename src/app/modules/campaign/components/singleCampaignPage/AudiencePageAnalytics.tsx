import React, {useEffect, useState} from 'react'
import {useIntl} from 'react-intl'
import '../../styles/_campaign.scss'
import {getLeadList} from '../../../leads/core/_requests'
import {useParams} from 'react-router-dom'
import {toast} from 'react-toastify'
import {Spinner} from '../../../widgets/components/General/Spinner'
import {BasicButton} from '../../../widgets/components/UI/BasicButton'
import {AddLeadsModal} from '../view/AddLeadsModal'
import {CreateLeadList} from '../../core/_requests'
import {LeadList} from './LeadList'
export const AudiencePageAnalytics = ({
  leadListCountValue,
}: {
  leadListCountValue: number | undefined
}) => {
  const {formatMessage} = useIntl()
  const [leadList, setLeadList] = useState([])
  const {campaignId} = useParams()
  const [loader, setLoader] = useState<boolean>()
  const [leadListLoader, setleadListLoader] = useState<boolean>(false)
  const [name, setName] = useState<string>('')
  const [linkedInURL, setLinkedInURL] = useState<string>('')
  const [validInput, setValidInput] = useState<boolean>(false)
  const [leadListName, setleadListName] = useState<boolean>(false)
  const [linkedinUrlFormat, setLinkedinUrlFormat] = useState<boolean>(false)
  const [isOpenLeadOptions, setIsOpenLeadOptions] = useState<boolean>(false)
  const [leadListCount, setLeadListCount] = useState<number>()
  const [openLeadsModal, setOpenLeadsModal] = useState<boolean>(false)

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
                    <LeadList
                      key={lead.leadListId}
                      lead={lead}
                      campaignId={campaignId}
                      getListOfList={getListOfList}
                      leadListCount={leadListCount}
                    ></LeadList>
                  )
                })}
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
        </>
      )}
    </>
  )
}
