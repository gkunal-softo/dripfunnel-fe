import axios from 'axios'
const API_URL = process.env.REACT_APP_BASE_API_URL
const LINKEDIN_CONNECT = `${API_URL}/onboarding/linkedin`

export const GET_FILE_URL = `${API_URL}/file`
const GET_PLAN_URL = `${API_URL}/plans`
const GET_CHECK_CHALLENGE = `${API_URL}/user/check-challenge`
const PUT_LINKEDIN_OTP = `${API_URL}/user/setOtp`
const GET_LINKEDIN_MESSAGE = `${API_URL}/user/get/linkedin-message`
const POST_LINKEDIN_MESSAGE = `${API_URL}/user/post/linkedin-message`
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

export const checkChallenge = () => {
  return axios.get(GET_CHECK_CHALLENGE, {
    validateStatus() {
      return true
    },
  })
}

export const putLinkedInOTP = (linkedinOtp: string) => {
  const payload = {
    otp: linkedinOtp,
  }
  return axios.post(PUT_LINKEDIN_OTP, payload, {
    validateStatus() {
      return true
    },
  })
}

export const getLinkedinMessage = () => {
  return axios.get(GET_LINKEDIN_MESSAGE, {
    validateStatus() {
      return true
    },
  })
}

export const postLinkedinMessage = () => {
  return axios.post(POST_LINKEDIN_MESSAGE, '', {
    validateStatus() {
      return true
    },
  })
}
