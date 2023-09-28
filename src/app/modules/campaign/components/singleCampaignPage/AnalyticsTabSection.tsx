import React,{useState} from 'react'
import '../../styles/_campaign.scss';
import {useIntl} from 'react-intl'
import Tabs, {Tab} from 'react-best-tabs'
import { SettingsAnalyticsPage } from './SettingsAnalyticsPage';
import { AudiencePageAnalytics } from './AudiencePageAnalytics';
import TreeDiagram from '../../../template/components/TreeStructure';

export const AnalyticsTabSection = () => {
    const {formatMessage} = useIntl()
// useStates 
    const [key, setKey] = useState(1)
  return (
    <>
          <Tabs
            activeTab={1}
            className='font-size-13'
            ulClassName='text-muted  dark-border setting-tabs'
            activityClassName='bg-primary'
            onClick={(event, tab) => setKey(tab)}
          >
            {
              <Tab title={formatMessage({id: 'Audience'})} className={`mr-3 mt-2`}>
                <div className='mt-4'>
                  <AudiencePageAnalytics/>
                </div>
              </Tab>
            }
            <Tab title={formatMessage({id: 'Workflow'})} className={`mr-3 mt-2`}>
              <div className='mt-4'>
                <TreeDiagram/>
              </div>
            </Tab>

            <Tab title={formatMessage({id: 'Activity Logs'})} className='mr-3 mt-2'>
              <div className='mt-4'>
              </div>
            </Tab>

            <Tab title={formatMessage({id: 'Settings'})} className='mr-3 mt-2'>
              <div className='mt-4'>
               <SettingsAnalyticsPage/>
              </div>
            </Tab>
          </Tabs>
    </>
  )
}
