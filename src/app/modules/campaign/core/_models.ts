import {type} from 'os'
import {LeadObject} from '../../leads/core/model/lead'
import {workflow} from '../../template/core/models/_workflowCard'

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
  totalLeadsCount?: number
  leadlistCount?: number
  user?: User
  acceptanceRate?: string
  replyRate?: string
  leadLists?: leadListObject[]
  totalExpectedLeads?: number
}

export type newCampaignObject = {
  campaignId: number
  name: string
}

export type leadListObject = {
  leadListId: number
  name: string
  linkedInURL: string
  createdAt: string
  leadsCount: number
  isScrapeCompleted: boolean
  expectedLeads: number
  updatedAt: string
  userId: number
  teamId: number
  campaignId: number
  status: 'PENDING' | 'INPROGRESS' | 'COMPLETED'
}

export type CampaignObject = {
  name: string
  leadLists: LeadObject[]
  workflow: workflow
  workingHour: workingHour
  userId: number
  excludeOtherCampaignLead: boolean
  excludeTeamCampaignLead: boolean
  timezone: timezone
  campaignId: number
  totalLeadsCount: number
  status: string
  createdAt: string
  user: userObject
  totalExpectedLeads: number
}

export type workingHour = {
  workingHourId: number
  startTime: number
  endTime: number
  timezone: timezone
  includeWeekEnds: boolean
}

export type timezone = {
  title: string
  timezoneId: number
  gmtDiff: number
}

export type WorkingHourValue = {
  timezone: string
  startTime: string
  endTime: string
  weekend: boolean
}

export type CampaignFormValue = {
  campaignName: string
}

export type User = {
  userId: number
  firstName: string
  lastName: string
  email: string
  linkedin_name: string
  linkedin_url: string
}
export type userObject = {
  userId: number
  linkedin_name: string
  linkedin_url: string
}

export type CampaignDetails = {
  acceptanceRate: string
  awaiting: number
  completed: number
  createdAt: string
  failed: number
  inProgress: number
  leadListsCount: number
  leadsCount: number
  replyRate: string
  isPaused: number
}

export type Analytics = {
  campaignId: number
  acceptanceRate: string
  replyRate: string
}

export type CsvDataType = {
  profileUrl: string
  firstName: string | null
  lastName: string | null
}
