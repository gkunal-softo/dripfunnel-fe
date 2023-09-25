import axios from 'axios'
const API_URL = process.env.REACT_APP_BASE_API_URL

const ACTIVITY_LOG = `${API_URL}/user-activity`

export const getUserActivityLogs = (page:number) => {
  return axios.get(`${ACTIVITY_LOG}?page=${page}&size=10`, {
    validateStatus(status) {
      return true
    },
  })
}

export const getUserActivity = () => {
    return axios.get(`${API_URL}/activity-limit`, {
      validateStatus(status) {
        return true
      },
    })
  }
  
