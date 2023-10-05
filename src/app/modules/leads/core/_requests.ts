import axios from 'axios'
const API_URL = process.env.REACT_APP_BASE_API_URL
import {serialize} from '../../../core/_util'

export const GET_LEADS_URL = `${API_URL}/leads`
export const DELETE_LEAD_URL = `${API_URL}/lead`
export const EXPORT_LEAD_URL = `${API_URL}/leads/export`

export const getLeads = ({
  currentPage,
  size,
  searchLead,
  campaignId,
}: {
  currentPage: number
  size: number
  searchLead: string
  campaignId: number
}) => {
  const object = {
    page: currentPage,
    size: size,
    search: searchLead,
    campaignId: campaignId,
  }

  return axios.get(`${GET_LEADS_URL}?${serialize(object)}`, {
    validateStatus() {
      return true
    },
  })
}

export const deleteLead = ({leadDeleteID}: {leadDeleteID: string}) => {
  return axios.delete(`${DELETE_LEAD_URL}/${leadDeleteID}`, {
    validateStatus() {
      return true
    },
  })
}

export const exportLeads = ({leadListId, campaignId}: {leadListId: number; campaignId: number}) => {
  return axios.get(`${EXPORT_LEAD_URL}?leadListId=${leadListId}&campaignId=${campaignId}`, {
    validateStatus() {
      return true
    },
  })
}
