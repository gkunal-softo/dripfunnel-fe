import {Navigate, Routes, Route, Outlet} from 'react-router-dom'
import { AllCampaignList } from './components/AllCampaignList'


const CampaignRoutes = () => {
  return (
    <Routes>
      <Route index element={<AllCampaignList />} />
    </Routes>
  )
}

export default CampaignRoutes
