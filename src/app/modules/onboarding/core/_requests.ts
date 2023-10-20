import axios from 'axios'
const API_URL = process.env.REACT_APP_BASE_API_URL
const LINKEDIN_CONNECT = `${API_URL}/onboarding/linkedin`

export const GET_FILE_URL = `${API_URL}/file`
const GET_PLAN_URL = `${API_URL}/stripe/plans`
//getLocation

//get all plans

export const getPlans = (currencyCode: string) => {
  return axios.get(`${GET_PLAN_URL}?currency_code=${currencyCode}`, {
    validateStatus() {
      return true
    },
  })
}
//CONNECT Linkedin
export const connectLinkedin = (linkedInEmail: string, linkedInPassword: string) => {
  const payload = {
    linkedInEmail,
    linkedInPassword,
  }
  return axios.put(LINKEDIN_CONNECT, payload, {
    validateStatus() {
      return true
    },
  })
}
