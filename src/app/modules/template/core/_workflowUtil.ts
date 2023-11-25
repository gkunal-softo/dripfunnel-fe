import {particularActionFlow, workflowActionFlowType} from './models/_workflowActionFlow'
import {singleWorkflow, workflowSteps} from './models/_treeStructure'

let topMostWorkFlowActionId: string | undefined
let topMostWorkStepId: number | undefined | null
let parent_action_list: any[] = []
let parentWorkStepId: number | undefined | null

function findParentStepId(data: singleWorkflow, targetStepId: number | null) {
  function findStepRecursive(
    currentStep: workflowSteps | null,
    target: number | null,
    parentStep: workflowSteps | null
  ): workflowSteps | null {
    if (!currentStep) {
      return null
    }

    if (currentStep?.workflowStepId === target) {
      return parentStep
    }
    const positiveResult: workflowSteps | null = findStepRecursive(
      currentStep?.positiveStep,
      target,
      currentStep
    )

    const negativeResult: workflowSteps | null = findStepRecursive(
      currentStep?.negativeStep,
      target,
      currentStep
    )

    const parentFoundStep: workflowSteps | null = positiveResult || negativeResult
    if (parentFoundStep) {
      if (parentFoundStep?.workflowAction?.workflowActionId !== 'WAIT_TIME') {
        if (parentFoundStep?.workflowAction?.isBinary) {
          if (parentFoundStep?.positiveStep?.workflowStepId === target) {
            if (
              !parent_action_list.includes(parentFoundStep?.workflowAction?.workflowActionId) &&
              !parent_action_list.includes(parentFoundStep?.workflowAction?.workflowActionId + '+')
            )
              parent_action_list.push(parentFoundStep?.workflowAction?.workflowActionId + '+')
          } else {
            if (
              !parent_action_list.includes(parentFoundStep?.workflowAction?.workflowActionId) &&
              !parent_action_list.includes(parentFoundStep?.workflowAction?.workflowActionId + '-')
            )
              parent_action_list.push(parentFoundStep?.workflowAction?.workflowActionId + '-')
          }
        } else {
          if (
            !parent_action_list.includes(parentFoundStep?.workflowAction?.workflowActionId) &&
            !parent_action_list.includes(parentFoundStep?.workflowAction?.workflowActionId + '+') &&
            !parent_action_list.includes(parentFoundStep?.workflowAction?.workflowActionId + '-')
          )
            parent_action_list.push(parentFoundStep?.workflowAction?.workflowActionId)
        }
      }
      parentWorkStepId = parentFoundStep.workflowStepId

      if (!parent_action_list.includes(topMostWorkFlowActionId)) {
        findStepRecursive(data?.workflowSteps, parentFoundStep?.workflowStepId, null)
      }
    }
    return parentFoundStep
  }
  if (parentWorkStepId !== topMostWorkStepId) {
    findStepRecursive(data?.workflowSteps, targetStepId, null)
  }
  return parent_action_list
}

function allowedWorkflowAction(
  workflowActionId: string,
  workflowStepId: number | null,
  actionFlowData: workflowActionFlowType,
  data: singleWorkflow
) {
  if (workflowStepId === 0) {
    const NOT_ALLOWED_FIRSTSTEP = actionFlowData?.NOT_ALLOWED_FIRSTSTEP
    if (NOT_ALLOWED_FIRSTSTEP && NOT_ALLOWED_FIRSTSTEP.includes(workflowActionId)) {
      return false
    } else {
      return true
    }
  } else {
    const desiredWorkflowAction = actionFlowData?.workflowActionFlow?.find(
      (workflowAction: particularActionFlow) => workflowAction.workflowActionId === workflowActionId
    )

    const action_list = findParentStepId(data, workflowStepId)
    if (desiredWorkflowAction?.OnlyAllowedAction) {
      if (action_list.includes(desiredWorkflowAction?.OnlyAllowedAction)) {
        return true
      } else {
        return false
      }
    } else if (desiredWorkflowAction?.canBeAllowedActions) {
      let allowed = false
      for (const action of action_list) {
        if (desiredWorkflowAction.canBeAllowedActions.includes(action)) {
          allowed = true
          break
        }
      }
      if (allowed) {
        return true
      }
    }
    let notAllowed = false
    for (const action of action_list) {
      if (desiredWorkflowAction?.NotAllowedActions.includes(action)) {
        notAllowed = true
        break
      }
    }
    if (notAllowed) {
      return false
    }
    return true
  }
}

export const getEnableDisableList = (
  workflowStepId: number | null,
  actionFlow: workflowActionFlowType,
  data: singleWorkflow,
  actionIDs: string[]
) => {
  if (data.workflowSteps === null) {
    parent_action_list = []
  }
  topMostWorkStepId = data.workflowSteps?.workflowStepId
  topMostWorkFlowActionId = data.workflowSteps?.workflowAction?.workflowActionId
  parentWorkStepId = null
  const finalListOfActions = new Array(12)
  for (let i = 0; i < actionIDs.length; i++) {
    const currentActionID = actionIDs[i]
    let x = allowedWorkflowAction(currentActionID, workflowStepId, actionFlow, data)
    finalListOfActions.push(x)
  }
  return finalListOfActions
}
