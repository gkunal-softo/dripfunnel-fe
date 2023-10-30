import React, {useEffect, useRef, useState} from 'react'
import {useIntl} from 'react-intl'
import LeadTable from '../components/LeadTable'
import LeadFilter from '../components/LeadFilter'
import {getAllCampaigns, getLeadList, getLeads} from '../core/_requests'
import {LeadDataObject, LeadListObject} from '../core/model/lead'
import {campaignObject} from '../../campaign/core/_models'
import {profileBreadCrumbs} from '../../profile/core/_constants'
import {PageHeading} from '../../template/components/PageHeading'
const LeadsHome = () => {
  const {formatMessage} = useIntl()
  let debounceTimeout: NodeJS.Timeout
  const [getLeadsLoader, setGetLeadsLoader] = useState(true)
  const [searchLead, setSearchLead] = useState('')
  const [currentPage, setCurrentPage] = useState(1)
  const [campaignId, setCampaignId] = useState(0)
  const [leadsCount, setLeadsCount] = useState(0)
  const [campaignsData, setCampaignsData] = useState<campaignObject[]>([
    {
      campaignId: 0,
      name: 'All Campaigns',
      status: '',
      createdAt: '',
      excludeOtherCampaignLead: false,
      excludeTeamCampaignLead: false,
    },
  ])
  const [leadData, setLeadData] = useState<LeadDataObject[]>([])
  const [leadList, setLeadList] = useState<LeadListObject[]>([
    {leadListId: 0, name: 'All Lead List'},
  ])
  const [leadListId, setLeadListId] = useState<number>(0)
  const size = 10
  const didMount = useRef(false)
  const handleGetLeads = async () => {
    try {
      setGetLeadsLoader(true)
      const {
        data: {success, errors, data},
      } = await getLeads({currentPage, size, searchLead, campaignId, leadListId})
      if (success) {
        setLeadsCount(data.totalLeadsCount)
        setLeadData(data.leads)
        setGetLeadsLoader(false)
      } else {
        setGetLeadsLoader(false)
      }
    } catch (err) {
      setGetLeadsLoader(false)
      console.log(err)
    }
  }
  const getCampaignsList = async () => {
    try {
      const {
        data: {success, errors, data},
      } = await getAllCampaigns()
      if (success) {
        setCampaignsData((prev) => [...prev, ...data])
      }
    } catch (err) {
      console.log(err)
    }
  }
  const handleGetLeadList = async () => {
    try {
      const {
        data: {success, errors, data},
      } = await getLeadList()
      if (success) {
        setLeadList((prev) => [...prev, ...data])
      }
    } catch (err) {
      console.log(err)
    }
  }

  useEffect(() => {
    getCampaignsList()
    handleGetLeadList()
  }, [])

  useEffect(() => {
    didMount.current = false
    setCurrentPage(1)
    clearTimeout(debounceTimeout)
    debounceTimeout = setTimeout(() => {
      handleGetLeads()
    }, 2000)
    return () => {
      clearTimeout(debounceTimeout)
    }
  }, [searchLead])

  useEffect(() => {
    if (didMount.current) handleGetLeads()
    else didMount.current = true
  }, [currentPage, campaignId, leadListId])

  return (
    <>
      <div className='card p-8 mb-4'>
        <PageHeading
          title={formatMessage({id: 'Leads'})}
          description={formatMessage({
            id: 'Leads represent the individuals with whom users connect and network.',
          })}
          tooltipText={formatMessage({id: 'GLOBAL.TOOLTIP.LEADS.TITLE'})}
          breadcrumbs={profileBreadCrumbs}
          breadcrumbTitle={formatMessage({id: 'Leads'})}
        ></PageHeading>
      </div>
      <LeadFilter
        searchLead={searchLead}
        setSearchLead={setSearchLead}
        campaignId={campaignId}
        setCampaignId={setCampaignId}
        campaignsData={campaignsData}
        leadList={leadList}
        leadListId={leadListId}
        setLeadListId={setLeadListId}
      />
      <LeadTable
        currentPage={currentPage}
        setCurrentPage={setCurrentPage}
        setLeadData={setLeadData}
        leadData={leadData}
        handleGetLeads={handleGetLeads}
        getLeadsLoader={getLeadsLoader}
        leadsCount={leadsCount}
        leadListId={leadListId}
        campaignId={campaignId}
      />
    </>
  )
}
export default LeadsHome
