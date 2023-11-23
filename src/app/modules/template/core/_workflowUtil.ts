import {particularActionFlow, workflowActionFlowType} from './models/_workflowActionFlow'
import {singleWorkflow, workflowSteps} from './models/_treeStructure'

// function findParentStepId(data: singleWorkflow, targetStepId: number | null) {
//   const parent_action_list: any[] = []
//   function findStepRecursive(
//     currentStep: workflowSteps | null,
//     target: number | null,
//     parentStep: workflowSteps | null
//   ): workflowSteps | null {
//     if (!currentStep) {
//       return null
//     }

//     if (currentStep?.workflowStepId === target) {
//       return parentStep
//     }
//     const positiveResult: workflowSteps | null = findStepRecursive(
//       currentStep?.positiveStep,
//       target,
//       currentStep
//     )

//     const negativeResult: workflowSteps | null = findStepRecursive(
//       currentStep?.negativeStep,
//       target,
//       currentStep
//     )

//     const parentFoundStep: workflowSteps | null = positiveResult || negativeResult
//     if (parentFoundStep) {
//       if (parentFoundStep?.workflowAction?.workflowActionId !== 'WAIT_TIME') {
//         if (parentFoundStep?.workflowAction?.isBinary) {
//           if (parentFoundStep?.positiveStep?.workflowStepId === target) {
//             parent_action_list.push(parentFoundStep?.workflowAction?.workflowActionId + '+')
//           } else {
//             parent_action_list.push(parentFoundStep?.workflowAction?.workflowActionId + '-')
//           }
//         } else {
//           parent_action_list.push(parentFoundStep?.workflowAction?.workflowActionId)
//         }
//       }
//       findStepRecursive(data?.workflowSteps, parentFoundStep?.workflowStepId, null)
//     }
//     return parentFoundStep
//   }
//   findStepRecursive(data?.workflowSteps, targetStepId, null)
//   return parent_action_list
// }

// function allowedWorkflowAction(
//   workflowActionId: string,
//   workflowStepId: number | null,
//   actionFlowData: workflowActionFlowType,
//   data: singleWorkflow
// ) {
//   if (workflowStepId === 0) {
//     const NOT_ALLOWED_FIRSTSTEP = actionFlowData?.NOT_ALLOWED_FIRSTSTEP
//     if (NOT_ALLOWED_FIRSTSTEP && NOT_ALLOWED_FIRSTSTEP.includes(workflowActionId)) {
//       return false
//     } else {
//       return true
//     }
//   } else {
//     const desiredWorkflowAction = actionFlowData?.workflowActionFlow?.find(
//       (workflowAction: particularActionFlow) => workflowAction.workflowActionId === workflowActionId
//     )

//     const action_list = findParentStepId(data, workflowStepId)
//     if (desiredWorkflowAction?.OnlyAllowedAction) {
//       if (action_list.includes(desiredWorkflowAction?.OnlyAllowedAction)) {
//         return true
//       } else {
//         return false
//       }
//     } else if (desiredWorkflowAction?.canBeAllowedActions) {
//       let allowed = false
//       for (const action of action_list) {
//         if (desiredWorkflowAction.canBeAllowedActions.includes(action)) {
//           allowed = true
//           break
//         }
//       }
//       if (allowed) {
//         return true
//       }
//     }
//     let notAllowed = false
//     for (const action of action_list) {
//       if (desiredWorkflowAction?.NotAllowedActions.includes(action)) {
//         notAllowed = true
//         break
//       }
//     }
//     if (notAllowed) {
//       return false
//     }

//     return true
//   }
// }

// function allowedWorkflowActions(
//   workflowActionIds: string[],
//   workflowStepId: number | null,
//   actionFlowData: workflowActionFlowType,
//   data: singleWorkflow
// ): boolean[] {
//   if (workflowStepId === 0) {
//     const NOT_ALLOWED_FIRSTSTEP = actionFlowData?.NOT_ALLOWED_FIRSTSTEP;
//     return workflowActionIds.map(
//       (workflowActionId) =>
//         !(NOT_ALLOWED_FIRSTSTEP && NOT_ALLOWED_FIRSTSTEP.includes(workflowActionId))
//     );
//   } else {
//     const action_list = findParentStepId(data, workflowStepId);

//     return workflowActionIds.map((workflowActionId) => {
//       const desiredWorkflowAction = actionFlowData?.workflowActionFlow?.find(
//         (workflowAction: particularActionFlow) =>
//           workflowAction.workflowActionId === workflowActionId
//       );

//       if (desiredWorkflowAction?.OnlyAllowedAction) {
//         return action_list.includes(desiredWorkflowAction?.OnlyAllowedAction);
//       } else if (desiredWorkflowAction?.canBeAllowedActions) {
//         return action_list.some((action) =>
//           desiredWorkflowAction.canBeAllowedActions.includes(action)
//         );
//       } else if (desiredWorkflowAction?.NotAllowedActions) {
//         return !action_list.some((action) =>
//           desiredWorkflowAction.NotAllowedActions.includes(action)
//         );
//       }

//       return true;
//     });
//   }
// }

// function allowedWorkflowActions(
//   workflowActionIds: string[],
//   workflowStepId: number | null,
//   actionFlowData: workflowActionFlowType,
//   data: singleWorkflow
// ): boolean[] {
//   const NOT_ALLOWED_FIRSTSTEP = actionFlowData?.NOT_ALLOWED_FIRSTSTEP || [];
//   const action_list = workflowStepId !== 0 ? findParentStepId(data, workflowStepId) : [];

//   return workflowActionIds.map((workflowActionId) => {
//     if (workflowStepId === 0) {
//       return !NOT_ALLOWED_FIRSTSTEP.includes(workflowActionId);
//     }

//     const desiredWorkflowAction = actionFlowData?.workflowActionFlow?.find(
//       (workflowAction: particularActionFlow) =>
//         workflowAction.workflowActionId === workflowActionId
//     );

//     if (desiredWorkflowAction?.OnlyAllowedAction) {
//       return action_list.includes(desiredWorkflowAction.OnlyAllowedAction);
//     } else if (desiredWorkflowAction?.canBeAllowedActions) {
//       return desiredWorkflowAction.canBeAllowedActions.some((action) =>
//         action_list.includes(action)
//       );
//     } else if (desiredWorkflowAction?.NotAllowedActions) {
//       return !desiredWorkflowAction.NotAllowedActions.some((action) =>
//         action_list.includes(action)
//       );
//     }

//     return true;
//   });
// }

// export const getEnableDisableList = (
//   workflowStepId: number | null,
//   actionFlow: workflowActionFlowType,
//   data: singleWorkflow,
//   actionIDs: string[]
// ) => {
//     let x = allowedWorkflowActions(actionIDs, workflowStepId, actionFlow, data)
//     console.log(x)
//   return x
// }

// NEWWWW

// function findParentStepId(
//   data: singleWorkflow,
//   targetStepId: number | null,
//   parent_action_list: string[] = []
// ): string[] {
//   function findStepRecursive(
//     currentStep: workflowSteps | null,
//     target: number | null,
//     parentStep: workflowSteps | null
//   ): workflowSteps | null {
//     if (!currentStep) {
//       return null;
//     }

//     if (currentStep?.workflowStepId === target) {
//       return parentStep;
//     }

//     const positiveResult: workflowSteps | null = findStepRecursive(
//       currentStep?.positiveStep,
//       target,
//       currentStep
//     );

//     const negativeResult: workflowSteps | null = findStepRecursive(
//       currentStep?.negativeStep,
//       target,
//       currentStep
//     );

//     const parentFoundStep: workflowSteps | null = positiveResult || negativeResult;
//     if (parentFoundStep) {
//       if (parentFoundStep?.workflowAction?.workflowActionId !== 'WAIT_TIME') {
//         if (parentFoundStep?.workflowAction?.isBinary) {
//           if (parentFoundStep?.positiveStep?.workflowStepId === target) {
//             parent_action_list.push(parentFoundStep?.workflowAction?.workflowActionId + '+');
//           } else {
//             parent_action_list.push(parentFoundStep?.workflowAction?.workflowActionId + '-');
//           }
//         } else {
//           if(parentFoundStep?.workflowAction)
//           parent_action_list.push(parentFoundStep?.workflowAction?.workflowActionId);
//         }
//       }
//       findStepRecursive(data?.workflowSteps, parentFoundStep?.workflowStepId, null);
//     }
//     return parentFoundStep;
//   }

//   findStepRecursive(data?.workflowSteps, targetStepId, null);
//   return parent_action_list;
// }

// function allowedWorkflowActions(
//   workflowActionIds: string[],
//   workflowStepId: number | null,
//   actionFlowData: workflowActionFlowType,
//   data: singleWorkflow,
//   action_list: string[]
// ): boolean[] {
//   const NOT_ALLOWED_FIRSTSTEP = actionFlowData?.NOT_ALLOWED_FIRSTSTEP || [];

//   return workflowActionIds.map((workflowActionId) => {
//     if (workflowStepId === 0) {
//       return !NOT_ALLOWED_FIRSTSTEP.includes(workflowActionId);
//     }

//     const desiredWorkflowAction = actionFlowData?.workflowActionFlow?.find(
//       (workflowAction: particularActionFlow) =>
//         workflowAction.workflowActionId === workflowActionId
//     );

//     if (desiredWorkflowAction?.OnlyAllowedAction) {
//       return Array.isArray(desiredWorkflowAction.OnlyAllowedAction) &&
//   desiredWorkflowAction.OnlyAllowedAction.some((action) =>
//     action_list.includes(action)
//   );
//     } else if (desiredWorkflowAction?.canBeAllowedActions) {
//       return desiredWorkflowAction.canBeAllowedActions.some((action) =>
//         action_list.includes(action)
//       );
//     } else if (desiredWorkflowAction?.NotAllowedActions) {
//       return !desiredWorkflowAction.NotAllowedActions.some((action) =>
//         action_list.includes(action)
//       );
//     }

//     return true;
//   });
// }

// export const getEnableDisableList = (
//   workflowStepId: number | null,
//   actionFlow: workflowActionFlowType,
//   data: singleWorkflow,
//   actionIDs: string[]
// ): boolean[] => {
//   const action_list =
//     workflowStepId !== 0 ? findParentStepId(data, workflowStepId,[]) : [];
//   return allowedWorkflowActions(actionIDs, workflowStepId, actionFlow, data, action_list);
// };

// even new code
// ---imp
function findParentStepId(
  data: singleWorkflow,
  targetStepId: number | null,
  parent_action_set: Set<string> = new Set()
): Set<string> {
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
      const workflowActionId = parentFoundStep?.workflowAction?.workflowActionId
      if (workflowActionId !== 'WAIT_TIME') {
        if (parentFoundStep?.workflowAction?.isBinary) {
          parent_action_set.add(
            workflowActionId +
              (parentFoundStep?.positiveStep?.workflowStepId === target ? '+' : '-')
          )
        } else {
          if (workflowActionId) parent_action_set.add(workflowActionId)
        }
      }
      findStepRecursive(data?.workflowSteps, parentFoundStep?.workflowStepId, null)
    }
    return parentFoundStep
  }

  findStepRecursive(data?.workflowSteps, targetStepId, null)
  return parent_action_set
}
// ---imp

// queue code
// function findParentStepId(
//   data: singleWorkflow,
//   targetStepId: number | null,
//   parent_action_set: Set<string> = new Set()
// ): Set<string> {
//   console.log(targetStepId);

//   const queue: workflowSteps[] = [];
//   const visited: Set<number|null> = new Set();

//   if (data?.workflowSteps) {
//     queue.push(data.workflowSteps);
//     visited.add(data?.workflowSteps?.workflowStepId);
//   }
//   while (queue.length > 0) {
//     const currentStep = queue.shift();
//     if (!currentStep) {
//       continue;
//     }

//     if (currentStep.workflowStepId === targetStepId) {
//       break; // Stop traversal if the targetStepId is found
//     }

//     const positiveStep = currentStep.positiveStep;
//     const negativeStep = currentStep.negativeStep;

//     if (positiveStep && !visited.has(positiveStep.workflowStepId)) {
//       queue.push(positiveStep);
//       visited.add(positiveStep.workflowStepId);
//     }

//     if (negativeStep && !visited.has(negativeStep.workflowStepId)) {
//       queue.push(negativeStep);
//       visited.add(negativeStep.workflowStepId);
//     }

//     const workflowActionId = currentStep.workflowAction?.workflowActionId;
//     if (workflowActionId !== 'WAIT_TIME') {
//       if (currentStep.workflowAction?.isBinary) {
//         parent_action_set.add(
//           workflowActionId +
//             (currentStep.positiveStep?.workflowStepId === targetStepId ? '+' : '-')
//         );
//       } else {
//         if (workflowActionId) parent_action_set.add(workflowActionId);
//       }
//     }
//   }

//   return parent_action_set;
// }

// queue code end

function allowedWorkflowActions(
  workflowActionIds: string[],
  workflowStepId: number | null,
  actionFlowData: workflowActionFlowType,
  data: singleWorkflow,
  action_set: Set<string>
): boolean[] {
  const NOT_ALLOWED_FIRSTSTEP = new Set(actionFlowData?.NOT_ALLOWED_FIRSTSTEP || [])

  return workflowActionIds.map((workflowActionId) => {
    if (workflowStepId === 0) {
      return !NOT_ALLOWED_FIRSTSTEP.has(workflowActionId)
    }

    const desiredWorkflowAction = actionFlowData?.workflowActionFlow?.find(
      (workflowAction: particularActionFlow) => workflowAction.workflowActionId === workflowActionId
    )

    if (desiredWorkflowAction?.OnlyAllowedAction) {
      return (
        Array.isArray(desiredWorkflowAction.OnlyAllowedAction) &&
        desiredWorkflowAction.OnlyAllowedAction.some((action) => action_set.has(action))
      )
    } else if (desiredWorkflowAction?.canBeAllowedActions) {
      return desiredWorkflowAction.canBeAllowedActions.some((action) => action_set.has(action))
    } else if (desiredWorkflowAction?.NotAllowedActions) {
      return !desiredWorkflowAction.NotAllowedActions.some((action) => action_set.has(action))
    }

    return true
  })
}

export const getEnableDisableList = (
  workflowStepId: number | null,
  actionFlow: workflowActionFlowType,
  data: singleWorkflow,
  actionIDs: string[]
): boolean[] => {
  const action_set =
    workflowStepId !== 0
      ? findParentStepId(data, workflowStepId, new Set<string>())
      : new Set<string>()
  console.log(action_set)
  console.log('hi')
  return allowedWorkflowActions(actionIDs, workflowStepId, actionFlow, data, action_set)
}

// even even new

// function findParentStepId(
//   data: singleWorkflow,
//   targetStepId: number | null | undefined,
//   parent_action_set: Set<string> = new Set(),
//   memo: Map<number, Set<string>> = new Map()
// ): Set<string> {
//   if (targetStepId !== null && targetStepId !== undefined && memo.has(targetStepId)) {
//     parent_action_set = new Set([...memo.get(targetStepId)!, ...parent_action_set]);
//     return parent_action_set;
//   }

//   function findStepRecursive(
//     currentStep: workflowSteps | null,
//     target: number | null | undefined,
//     parentStep: workflowSteps | null
//   ): workflowSteps | null {
//     if (!currentStep) {
//       return null;
//     }

//     if (currentStep?.workflowStepId === target) {
//       return parentStep;
//     }

//     const positiveResult: workflowSteps | null = findStepRecursive(
//       currentStep?.positiveStep,
//       target,
//       currentStep
//     );

//     const negativeResult: workflowSteps | null = findStepRecursive(
//       currentStep?.negativeStep,
//       target,
//       currentStep
//     );

//     const parentFoundStep: workflowSteps | null = positiveResult || negativeResult;
//     if (parentFoundStep) {
//       const workflowActionId = parentFoundStep?.workflowAction?.workflowActionId;
//       if (workflowActionId !== 'WAIT_TIME') {
//         if (parentFoundStep?.workflowAction?.isBinary) {
//           parent_action_set.add(workflowActionId + (parentFoundStep?.positiveStep?.workflowStepId === target ? '+' : '-'));
//         } else {
//           if (workflowActionId) parent_action_set.add(workflowActionId);
//         }
//       }
//       findStepRecursive(data?.workflowSteps, parentFoundStep?.workflowStepId, null);
//     }
//     return parentFoundStep;
//   }

//   if (targetStepId !== null && targetStepId !== undefined) {
//     findStepRecursive(data?.workflowSteps, targetStepId, null);
//     memo.set(targetStepId, parent_action_set);
//   }

//   return parent_action_set;
// }

// function allowedWorkflowActions(
//   workflowActionIds: string[],
//   workflowStepId: number | null,
//   actionFlowData: workflowActionFlowType,
//   data: singleWorkflow,
//   action_set: Set<string>
// ): boolean[] {
//   const NOT_ALLOWED_FIRSTSTEP = new Set(actionFlowData?.NOT_ALLOWED_FIRSTSTEP || []);

//   return workflowActionIds.map((workflowActionId) => {
//     if (workflowStepId === 0) {
//       return !NOT_ALLOWED_FIRSTSTEP.has(workflowActionId);
//     }

//     const desiredWorkflowAction = actionFlowData?.workflowActionFlow?.find(
//       (workflowAction: particularActionFlow) =>
//         workflowAction.workflowActionId === workflowActionId
//     );

//     if (desiredWorkflowAction?.OnlyAllowedAction) {
//       return (
//         Array.isArray(desiredWorkflowAction.OnlyAllowedAction) &&
//         desiredWorkflowAction.OnlyAllowedAction.some((action) =>
//           action_set.has(action)
//         )
//       );
//     } else if (desiredWorkflowAction?.canBeAllowedActions) {
//       return desiredWorkflowAction.canBeAllowedActions.some((action) =>
//         action_set.has(action)
//       );
//     } else if (desiredWorkflowAction?.NotAllowedActions) {
//       return !desiredWorkflowAction.NotAllowedActions.some((action) =>
//         action_set.has(action)
//       );
//     }

//     return true;
//   });
// }

// export const getEnableDisableList = (
//   workflowStepId: number | null,
//   actionFlow: workflowActionFlowType,
//   data: singleWorkflow,
//   actionIDs: string[]
// ): boolean[] => {
//   const action_set =
//     workflowStepId !== 0 ? findParentStepId(data, workflowStepId, new Set<string>()) : new Set<string>();
//     console.log(allowedWorkflowActions(actionIDs, workflowStepId, actionFlow, data, action_set))
//   return allowedWorkflowActions(actionIDs, workflowStepId, actionFlow, data, action_set);
// };
