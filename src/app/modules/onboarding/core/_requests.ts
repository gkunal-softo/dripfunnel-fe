import axios from 'axios'
const API_URL = process.env.REACT_APP_BASE_API_URL
const IPSTACK_URL = `${process.env.REACT_APP_IPSTACK_LINK}?access_key=${process.env.REACT_APP_IPSTACK_ACCESS_KEY}&format=1`

export const GET_FILE_URL = `${API_URL}/file`

//getLocation
export const getLocation = () => {
  return axios.get(IPSTACK_URL)
}
