export type Lead = {
  leadId: number
  firstName: string
  lastName: string
  navigationUrl: string
  linkedInProfileImageUrl: string
}
export type UserActivitiesObject = {
  type: string
  status: string
  description: string
  createdAt: string
}
export type LeadDataObject = {
  leadId: number
  firstName: string
  lastName: string
  email: string
  location: string
  status: string
  position: string
  currentCompany: string
  updatedAt: string
  linkedInProfileImageUrl: string
  navigationUrl: string
  headLine: string
  city: string
  country: string
  userActivities: UserActivitiesObject[]
}
export type LeadListObject = {
  leadListId: number
  name: string
}

export type LeadObject = {
  leadListId: number
  campaignId: number
  teamId: number
  name: number
  userId: number
  expectedLeads: number
}
