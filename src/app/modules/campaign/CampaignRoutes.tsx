import {Navigate, Routes, Route, Outlet} from 'react-router-dom'
import {AllCampaignList} from './components/AllCampaignList'
import {CreateCampaignFlowPage} from './components/CreateCampaignFlowPage'

const CampaignRoutes = () => {
  return (
    <Routes>
      <Route index element={<AllCampaignList />} />
      <Route path='create' element={<CreateCampaignFlowPage />} />
    </Routes>
  )
}

export default CampaignRoutes
