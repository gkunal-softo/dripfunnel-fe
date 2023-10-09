import axios from 'axios'
const API_URL = process.env.REACT_APP_BASE_API_URL
const IPSTACK_URL = `${API_URL}/location`

export const GET_FILE_URL = `${API_URL}/file`
const GET_PLAN_URL = `${API_URL}/plans`
//getLocation
export const getLocation = () => {
  return axios.get(IPSTACK_URL, {
    validateStatus() {
      return true
    },
  })
}

//get all plans

export const getPlans = (currencyCode: string) => {
  return axios.get(`${GET_PLAN_URL}?currency_code=${currencyCode}`, {
    validateStatus() {
      return true
    },
  })
}
