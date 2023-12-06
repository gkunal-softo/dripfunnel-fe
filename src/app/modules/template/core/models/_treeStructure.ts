export interface workflowAction {
  workflowActionId: string
  name: string
  isBinary: boolean
  user: string
  workflowId: string
  campaignId: number
  type: string
  status: string
  image: string
  hasMessage: boolean
  updatedAt: string | null
  imageOnSteps: string
  imageOnHover: string
}
export interface workflowSteps {
  workflowStepId: number | null
  workflowAction: workflowAction | null
  positiveStep: workflowSteps
  negativeStep: workflowSteps
  primaryValue: string
  secondaryValue: string
}
export interface singleWorkflow {
  workflowId: number
  workflowSteps: workflowSteps | null
  userId: number
  name: string
  status: string
}

export interface workflowStepArr {
  workflowStepId: number | null
  workflowAction: workflowAction | null
  positiveStepId: number | null
  negativeStepId: number | null
  primaryValue: string
  secondaryValue: string
}
