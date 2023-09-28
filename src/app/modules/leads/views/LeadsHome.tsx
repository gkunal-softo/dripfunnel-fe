import React, {useEffect, useState} from 'react'
import LeadTable from '../components/LeadTable'
import LeadFilter from '../components/LeadFilter'
import {getLeads} from '../core/_requests'
import {useIntl} from 'react-intl'

const LeadsHome = () => {
  let debounceTimeout: NodeJS.Timeout
  const [getLeadsLoader, setGetLeadsLoader] = useState(true)
  const [searchLead, setSearchLead] = useState('')
  const [currentPage, setCurrentPage] = useState(1)
  console.log(currentPage)
  const [leadsCount, setLeadsCount] = useState(0)
  const [leadData, setLeadData] = useState([])
  const size = 10
  const {formatMessage} = useIntl()
  const getLeadList = async () => {
    try {
      setGetLeadsLoader(true)
      const {
        data: {success, errors, data},
      } = await getLeads({currentPage, size, searchLead})
      if (success) {
        setGetLeadsLoader(false)
        setLeadsCount(data.totalLeadsCount)
        setLeadData(data.leads)
      } else {
        setGetLeadsLoader(false)
      }
    } catch (err) {
      setGetLeadsLoader(false)
      console.log(err)
    }
  }

  useEffect(() => {
    clearTimeout(debounceTimeout)
    debounceTimeout = setTimeout(() => {
      getLeadList()
    }, 2000)
    return () => {
      clearTimeout(debounceTimeout)
    }
  }, [currentPage, searchLead])

  return (
    <>
      <LeadFilter searchLead={searchLead} setSearchLead={setSearchLead} />
      <LeadTable
        currentPage={currentPage}
        setCurrentPage={setCurrentPage}
        setLeadData={setLeadData}
        leadData={leadData}
        getLeadList={getLeadList}
        getLeadsLoader={getLeadsLoader}
        leadsCount={leadsCount}
      />
    </>
  )
}
export default LeadsHome
