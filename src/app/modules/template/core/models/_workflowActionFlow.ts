export interface particularActionFlow {
  NotAllowedActions: string[]
  canBeAllowedActions: string[]
  workflowActionFlowId: number
  OnlyAllowedAction: string[]
  createdAt: string
  updatedAt: string
  workflowActionId: string
}

export interface workflowActionFlowType {
  workflowActionFlow: particularActionFlow[]
  NOT_ALLOWED_FIRSTSTEP: string[]
}
