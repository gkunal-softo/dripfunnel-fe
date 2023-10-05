import axios from 'axios'
const API_URL = process.env.REACT_APP_BASE_API_URL

export const GET_CAMPAIGNS_URL = `${API_URL}/campaign`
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
  return axios.post(
    `${GET_CAMPAIGNS_URL}`,
    payload,
    {
      validateStatus() {
        return true
      },
    }
  )
}
