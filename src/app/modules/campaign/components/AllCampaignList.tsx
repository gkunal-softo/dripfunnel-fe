import React, {useEffect, useState} from 'react'
import '../styles/_campaign.scss'
import {useIntl} from 'react-intl'
import {CampaignListTableHead} from './CampaignListTableHead'
import {NewCampaignModal} from './view/NewCampaignModal'
import {getAllCampaigns, createCampaigns, checkLinkedIn} from '../core/_requests'
import {toast} from 'react-toastify'
import {useNavigate} from 'react-router-dom'
import {toAbsoluteUrl} from '../../../../_metronic/helpers'
import {LinkedInModal} from './view/LinkedInModal'
import {campaignObject, newCampaignObject} from '../core/_models'
import {useAuth} from '../../auth'
import {BasicButton} from '../../widgets/components/UI/BasicButton'
import {PageHeading} from '../../template/components/PageHeading'
import {profileBreadCrumbs} from '../../profile/core/_constants'
import NoDataPage from '../../widgets/components/NoDataPage'

export const AllCampaignList = () => {
  const {formatMessage} = useIntl()
  const navigate = useNavigate()
  const [getCampaignsLoader, setGetCampaignsLoader] = useState<boolean>(true)
  const [campaignsData, setCampaignsData] = useState<campaignObject[]>([])
  const [campaignModalLoader, setCampaignModalLoader] = useState<boolean>(false)
  const [campaignsCount, setCampaignsCount] = useState<number>(0)
  const [campaignName, setCampaignName] = useState<string>('')
  const [newCampaign, setNewCampaign] = useState<newCampaignObject>()
  const {selected} = useAuth()
  const [checkedValue, setcheckedValue] = useState(false)

  const getCampaignsList = async (status?: string) => {
    try {
      setGetCampaignsLoader(true)
      const {
        data: {success, errors, data},
      } = await getAllCampaigns(status)
      if (success) {
        setCampaignsData(data)
        setGetCampaignsLoader(false)
      } else {
        setGetCampaignsLoader(false)
        errors.forEach((error: string) => {
          toast.error(formatMessage({id: error}))
        })
      }
    } catch (err) {
      setGetCampaignsLoader(false)
      console.log(err)
    }
  }

  const createCampaignName = async () => {
    try {
      setCampaignModalLoader(true)
      const {
        data: {success, errors, data},
      } = await createCampaigns(campaignName)
      if (success) {
        setCampaignModalLoader(false)
        setNewCampaign(data)
        toast.success(formatMessage({id: 'Campaign created successfully'}))
        setCampaignName('')
        navigate(`create-flow/${data.campaignId}`)
      } else {
        setCampaignModalLoader(false)
        errors.forEach((error: string) => {
          toast.error(formatMessage({id: error}))
        })
      }
    } catch (err) {
      setCampaignModalLoader(false)
      console.log(err)
    }
  }

  const checkButton = async () => {
    try {
      if (campaignsData.length == 0) {
        const {
          data: {success, errors, data},
        } = await checkLinkedIn()
        if (success) {
          if (!data.isLinkedInCredsAvailable) {
            setOpenLinkedInModal(true)
          } else {
            setOpenCampaignModal(true)
          }
        }
      } else {
        setOpenCampaignModal(true)
      }
    } catch (err) {
      console.log(err)
    }
  }
  useEffect(() => {
    getCampaignsList()
  }, [])

  const handleToggleResponseClick = (e: any) => {
    if (e.target.checked) {
      setcheckedValue(true)
      getCampaignsList('ACTIVE')
    } else {
      setcheckedValue(false)
      getCampaignsList()
    }
  }

  const [openCampaignModal, setOpenCampaignModal] = useState<boolean>(false)
  const [openLinkedInModal, setOpenLinkedInModal] = useState<boolean>(false)

  return (
    <>
      <div className='bg-white bar mb-5'>
        <div className='title d-md-flex justify-content-md-between p-8'>
          <PageHeading
            title={formatMessage({id: 'Campaign'})}
            description={formatMessage({
              id: 'A campaign is a series of steps related to processing data. It is similar to the closely related concept of a business process.',
            })}
            tooltipText={formatMessage({id: 'GLOBAL.TOOLTIP.CAMPAIGNS.TITLE'})}
            breadcrumbs={profileBreadCrumbs}
            breadcrumbTitle={formatMessage({id: 'Campaign'})}
          ></PageHeading>
          <div className='d-flex align-items-md-end flex-md-column'>
            <BasicButton
              buttonText={formatMessage({id: 'Create campaign'})}
              onClick={() => checkButton()}
              height='40px'
              color='var(--orange-color)'
              hoverColor='var(--orange-hover-color)'
              textColor='#fff'
              padding='12px 16px'
            />
            <div className='d-flex align-items-end gap-3 rounded-1 h-40px font-size-12 rounded-start-0'>
              <input
                id='activeOnlyCheckbox'
                className='form-check-input custom-checkbox'
                type='checkbox'
                checked={checkedValue}
                onChange={(e) => handleToggleResponseClick(e)}
              />
              <label className='fw-semibold'>{formatMessage({id: 'Active only'})}</label>
            </div>
          </div>
        </div>
      </div>
      <div className='border-gray-200'></div>
      {campaignsData.length !== 0 ? (
        <CampaignListTableHead
          campaignsData={campaignsData}
          getCampaignsList={getCampaignsList}
          checkedValue={checkedValue}
        />
      ) : (
        <div className='p-8 bg-white no-data-radius'>
          <NoDataPage />
        </div>
      )}
      <LinkedInModal
        openLinkedInModal={openLinkedInModal}
        setOpenLinkedInModal={setOpenLinkedInModal}
        setOpenLinkedIn={setOpenLinkedInModal}
      ></LinkedInModal>
      <NewCampaignModal
        openCampaignModal={openCampaignModal}
        setOpenCampaignModal={setOpenCampaignModal}
        campaignModalLoader={campaignModalLoader}
        createCampaignName={createCampaignName}
        campaignName={campaignName}
        setCampaignName={setCampaignName}
      />
    </>
  )
}
