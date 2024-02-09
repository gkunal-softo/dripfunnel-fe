import React, {useEffect, useRef, useState} from 'react'
import {useIntl} from 'react-intl'
import LeadTable from '../components/LeadTable'
import LeadFilter from '../components/LeadFilter'
import {getAllCampaigns, getLeadList, getLeads} from '../core/_requests'
import {LeadDataObject, LeadListObject} from '../core/model/lead'
import {campaignObject, userObject} from '../../campaign/core/_models'
import {Roles, profileBreadCrumbs} from '../../profile/core/_constants'
import {PageHeading} from '../../template/components/PageHeading'
import {getUserList} from '../../profile/core/_requests'
import {useAuth} from '../../../../app/modules/auth'
const LeadsHome = () => {
  const {formatMessage} = useIntl()
  const {currentUser} = useAuth()
  let debounceTimeout: NodeJS.Timeout
  const [getLeadsLoader, setGetLeadsLoader] = useState(true)
  const [searchLead, setSearchLead] = useState('')
  const [currentPage, setCurrentPage] = useState(1)
  const [campaignId, setCampaignId] = useState(0)
  const [leadsCount, setLeadsCount] = useState(0)

  const [statusFilter, setStatusFilter] = useState<string | undefined>('')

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
  const [usersData, setUsersData] = useState<userObject[]>([
    {
      userId: 0,
      linkedin_name: 'All Accounts',
      linkedin_url: 'linkedin_url',
    },
  ])
  const [leadListId, setLeadListId] = useState<number>(0)
  const [userId, setUserId] = useState<number>(0)
  const [flag, setFlag] = useState<boolean>(true)
  const size = 10
  const didMount = useRef(false)
  const {
    setTeamLength,
    campaign_Id,
    setCampaign_Id,
    status_filter,
    setStatus_filter,
    isNavigate,
    setIsNavigate,
  } = useAuth()

  const handleGetLeads = async () => {
    try {
      setGetLeadsLoader(true)
      const statusFilterData = campaign_Id !== 0 ? statusFilter : undefined
      const promises = [
        getLeads({
          currentPage,
          size,
          searchLead,
          campaignId,
          leadListId,
          userId,
          statusFilter: statusFilterData,
        }),
        getAllCampaigns(),
        getLeadList(),
      ]
      if (currentUser?.role !== Roles.MEMBER) {
        promises.push(getUserList())
      }
      const [leadsResponse, campaignsResponse, leadListResponse, usersResponse] =
        await Promise.all(promises)

      const leadsData = leadsResponse.data

      const campaignsData = campaignsResponse.data
      const leadListData = leadListResponse.data
      const usersListData = usersResponse ? usersResponse.data : undefined

      if (leadsData.success) {
        setLeadsCount(leadsData.data.totalLeadsCount)
        setLeadData(leadsData.data.leads)
      }

      if (campaignsData.success) {
        if (flag) setCampaignsData([{name: 'All Campaign', campaignId: 0}, ...campaignsData.data])
      }
      if (leadListData.success) {
        if (flag) setLeadList([{name: 'All Lead List', leadListId: 0}, ...leadListData.data])
      }
      if (usersListData && usersListData.success) {
        if (flag) {
          setTeamLength(usersListData.data.length)
          setUsersData((prev) => [...prev, ...usersListData.data])
        }
      }
      setGetLeadsLoader(false)
      setFlag(false)
    } catch (err) {
      setGetLeadsLoader(false)
      console.log(err)
    }
  }

  useEffect(() => {
    if (!didMount.current) {
      handleGetLeads()
    }
  }, [])

  useEffect(() => {
    if (isNavigate) {
      setCampaignId(campaign_Id), setStatusFilter(status_filter)
      setIsNavigate(false), setCampaignsData(campaignsData.slice(0, 1))
      setLeadList(leadList.slice(0, 1))
      setFlag(false)
    } else {
      setCampaign_Id(campaignId), setStatus_filter(statusFilter)
      setIsNavigate(false), setFlag(false)
    }
    if (didMount.current) {
      handleGetLeads()
    } else {
      didMount.current = true
    }
  }, [currentPage, campaignId, leadListId, userId, statusFilter])

  useEffect(() => {
    if (didMount.current) {
      setCurrentPage(1)
      console.log('Effect 2', campaignId) ////////

      clearTimeout(debounceTimeout)
      debounceTimeout = setTimeout(() => {
        setFlag(false)
        handleGetLeads()
      }, 2000)
    } else {
      didMount.current = true
    }
    return () => {
      clearTimeout(debounceTimeout)
    }
  }, [searchLead])

  return (
    <>
      <div className='card p-md-8 mb-4 p-4'>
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
        usersData={usersData}
        userId={userId}
        setUserId={setUserId}
        statusFilter={statusFilter}
        setStatusFilter={setStatusFilter}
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
