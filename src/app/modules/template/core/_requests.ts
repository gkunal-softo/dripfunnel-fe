import axios from 'axios'
const API_URL = process.env.REACT_APP_BASE_API_URL
// API declarations
export const GET_WORKFLOW_ACTIONS = `${API_URL}/workflow/actions`

export const getWorkflowActions = () => {
  return axios.get(`${GET_WORKFLOW_ACTIONS}`, {
    validateStatus(status) {
      return true
    },
  })
}
