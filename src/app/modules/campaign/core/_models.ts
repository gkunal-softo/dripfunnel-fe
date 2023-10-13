import {type} from 'os'
import {LeadObject} from '../../leads/core/model/lead'
import {workflow} from '../../template/core/models/_workflowCard'
import {workflowSteps} from '../../template/core/models/_treeStructure'

export type Campaign = {
  campaignId: number
  name: string
}
export type campaignObject = {
  campaignId: number
  name: string
  status: string
  createdAt: string
  excludeOtherCampaignLead: boolean
  excludeTeamCampaignLead: boolean
}

export type newCampaignObject = {
  campaignId: number
  name: string
}

export type leadListObject = {
  leadListId: number
  name: string
  linkedInURL: string
}

export type CampaignObject = {
  name: string
  leadLists: LeadObject[]
  workflow: workflow
  workingHour: workingHour
  userId: number
}

export type workingHour = {
  startTime: number
  endTime: number
  timezone: timezone
}

export type timezone = {
  title: string
}
