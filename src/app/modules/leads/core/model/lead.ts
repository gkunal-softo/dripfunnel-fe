export type Lead = {
  leadId: number
  firstName: string
  lastName: string
  profileLinkedInURL: string
  linkedInProfileImageUrl: string
}

export type LeadDataObject = {
  leadId: number
  firstName: string
  lastName: string
  email: string
  location: string
  status: string
  currentTitle: string
  currentCompany: string
  updatedAt: string
  linkedInProfileImageUrl: string
  profileLinkedInURL: string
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
}
