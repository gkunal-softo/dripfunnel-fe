export interface LimitType {
  emailRequest: Limit
  endorsements: Limit
  follows: Limit
  inMail: Limit
  likes: Limit
  message: Limit
  request: Limit
  views: Limit
  range: number
  userActivityLimitId: number
  activityShieldEnabled: boolean
}

export interface Limit {
  full: number
  userLimit: number
  limited: number
}
