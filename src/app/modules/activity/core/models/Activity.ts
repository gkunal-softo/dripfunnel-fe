import {Campaign} from '../../../campaign/core/_models'
import {Lead} from '../../../leads/core/model/lead'

export type Activity = {
  userActivityId: number
  type: string
  lead: Lead
  campaign: Campaign
  createdAt: string
  status: string
}

export type ActivityByDate = {
  [key: string]: Activity[]
}
