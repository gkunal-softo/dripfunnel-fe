import axios from 'axios'
const API_URL = process.env.REACT_APP_BASE_API_URL
export const GET_CAMPAIGNS_URL = `${API_URL}/campaign`
export const GET_ALL_TIMEZONES = `${API_URL}/timezones`
export const GET_ALL_WORKFLOW = `${API_URL}/workflow`

export const getAllCampaigns = () => {
  return axios.get(`${GET_CAMPAIGNS_URL}`, {
    validateStatus() {
      return true
    },
  })
}

export const createCampaigns = (name: string) => {
  const payload = {
    name: name,
  }
  return axios.post(`${GET_CAMPAIGNS_URL}`, payload, {
    validateStatus() {
      return true
    },
  })
}

export const getAllTimezones = () => {
  return axios.get(`${GET_ALL_TIMEZONES}`, {
    validateStatus() {
      return true
    },
  })
}

export const getAllWorkflow = () => {
  return axios.get(`${GET_ALL_WORKFLOW}`, {
    validateStatus() {
      return true
    },
  })
}
