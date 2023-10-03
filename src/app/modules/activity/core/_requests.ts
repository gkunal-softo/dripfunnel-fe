import axios from 'axios'
import {Limits} from './_constant'
const API_URL = process.env.REACT_APP_BASE_API_URL

const ACTIVITY_LOG = `${API_URL}/user-activity`

export const getUserActivityLogs = (page: number) => {
  return axios.get(`${ACTIVITY_LOG}?page=${page}&size=5`, {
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

export const updateUserActivity = (body: Record<string, number | Limits | string>) => {
  return axios.put(
    `${`${API_URL}/edit-activity-limit`}`,
    {...body},
    {
      validateStatus(status) {
        return true
      },
    }
  )
}
