import {Campaign} from '../../../campaign/core/_models'
import {Lead} from '../../../leads/core/_models'

export type Activity = {
  userActivityId: number
  type: string
  lead: Lead
  campaign: Campaign
}
    