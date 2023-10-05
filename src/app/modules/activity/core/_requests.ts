import axios from 'axios'
import {Limit} from './models/LimitType'
import {serialize} from '../../../core/_util'

const API_URL = process.env.REACT_APP_BASE_API_URL

const ACTIVITY_LOG = `${API_URL}/user-activity`

export const getUserActivityLogs = (page: number, userId?: number, campaignId?: number) => {
  const object = {
    page,
    size: 5,
    userId,
    campaignId,
  }
  console.log(object, ' obb')
  return axios.get(`${ACTIVITY_LOG}?${serialize(object)}`, {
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

export const updateUserActivity = (body: Record<string, number | Limit | string>) => {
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

export const getAllUsersOfTeam = () => {
  return axios.get(`${API_URL}/company/users`, {
    validateStatus(status) {
      return true
    },
  })
}

export const getAllCampaign = () => {
  return axios.get(`${API_URL}/campaign`, {
    validateStatus(status) {
      return true
    },
  })
}
