export interface workflowAction {
  workflowActionId: string
  name: string
  isBinary: boolean
  user: string
  workFlowId: string
}
export interface workflowSteps {
  workflowStepId: number | null
  workflowAction: workflowAction | null
  positiveStep: workflowSteps
  negativeStep: workflowSteps
}
export interface singleWorkflow {
  workflowId: number
  workflowSteps: workflowSteps | null
  userId: number
}
