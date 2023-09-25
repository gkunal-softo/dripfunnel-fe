import {useIntl} from 'react-intl'
import '../styles/_activity.scss'
import {PageTitle} from '../../../../../src/_metronic/layout/core/index'
// @ts-ignore
import 'rc-slider/assets/index.css'
import {ActivityCard} from './ActivityCard'
import { useEffect, useState } from 'react'
import { getUserActivityLogs } from '../core/_requests'
import { Activity } from '../core/_models'

export function ActivityLog() {
  const {formatMessage} = useIntl()
  const [page,setPage] = useState(1)

  // const recentActivities = [{activityType: 'profile',name:'Nikita',campaign:'ahdjhdjhkjahfkh'}, {activityType: 'request',name:'Nikita',campaign:'ahdjhdjhkjahfkh'},{activityType: 'request',name:'Nikita',campaign:'ahdjhdjhkjahfkh'}]
  const [recentActivities,setRecentActivities] = useState([])

  const getActivityLogs = async ()=>{
    const {
      data: {data: data, success},
    } = await getUserActivityLogs(page)
    if(success){
      setRecentActivities(data)
    }
  }

  useEffect(()=>{
    getActivityLogs()
  },[])  

  return (
    <>
      <PageTitle
        // breadcrumbs={<></>}
        description={formatMessage({id: 'Activity'})}
      >
        {formatMessage({id: 'Activity'})}
      </PageTitle>
        <div className='settings-profile-container'>
          <div className='card row'>
            <div className='card-body'>
              <div>
                <h1 className='activity-heading fw-bold fs-4 text-dark mb-4'>
                  {formatMessage({id: 'Recent activity'})}
                </h1>
              </div>
              <div className=''>
                {recentActivities.map((activity: Activity, index: number) => (
                  <ActivityCard
                    activity={activity}
                    index={index}
                    length={recentActivities?.length}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
    </>
  )
}
