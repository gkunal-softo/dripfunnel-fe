import axios from 'axios'
const API_URL = process.env.REACT_APP_BASE_API_URL
// API declarations
export const GET_WORKFLOW_ACTIONS = `${API_URL}/workflow/actions`
export const GET_ALL_WORKFLOWS = `${API_URL}/workflow`

export const getWorkflowActions = () => {
  return axios.get(`${GET_WORKFLOW_ACTIONS}`, {
    validateStatus(status) {
      return true
    },
  })
}

export const getAllWorkflows = () => {
  return axios.get(`${GET_ALL_WORKFLOWS}`, {
    validateStatus(status) {
      return true
    },
  })
}

export const addNewWorkflow = (name: string) => {
  const payload = {
    name,
  }

  return axios.post(GET_ALL_WORKFLOWS, payload, {
    validateStatus(status) {
      return true
    },
  })
}
