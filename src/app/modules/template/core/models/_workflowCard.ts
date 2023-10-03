interface user {
    userId: number
    firstName: string
    lastName: string
  }
export  interface workflow {
    workflowId: number
    name: string
    createdAt: string
    updatedAt: string
    teamId: number
    user: user
    firstStepId: number
  }