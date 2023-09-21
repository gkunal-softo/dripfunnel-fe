import {useIntl} from 'react-intl'
import '../styles/_activity.scss'
import {PageTitle} from '../../../../../src/_metronic/layout/core/index'
// @ts-ignore
import 'rc-slider/assets/index.css'
import {ActivityCard} from './ActivityCard'

export function ActivityLog() {
  const {formatMessage} = useIntl()

  const recentActivities = [{activityType: 'profile',name:'Nikita',campaign:'ahdjhdjhkjahfkh'}, {activityType: 'request',name:'Nikita',campaign:'ahdjhdjhkjahfkh'},{activityType: 'request',name:'Nikita',campaign:'ahdjhdjhkjahfkh'}]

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
                {recentActivities.map((activity: any, index: any) => (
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
