import {useIntl} from 'react-intl'
import '../styles/_activity.scss'
import {PageTitle} from '../../../../../src/_metronic/layout/core/index'
// @ts-ignore
import {ActivityCard} from './ActivityCard'
import {useEffect, useRef, useState} from 'react'
import {getUserActivityLogs} from '../core/_requests'
import {Activity} from '../core/models/Activity'

export function ActivityLog() {
  const {formatMessage} = useIntl()
  const [page, setPage] = useState(1)
  const [totalActivityCount, setTotalActivityCount] = useState<number>(0)
  const [recentActivities, setRecentActivities] = useState<Activity[]>([])

  const getActivityLogs = async () => {
    try {
      const {
        data: {data: data, success},
      } = await getUserActivityLogs(page)
      if (success) {
        const {activities, totalActivityCount} = data
        setTotalActivityCount(totalActivityCount)
        setRecentActivities((prevData: any) => [...prevData, ...activities])
      }
    } catch (error: any) {
      console.log(error)
    }
  }

  useEffect(() => {
    if (recentActivities.length <= totalActivityCount) {
      getActivityLogs()
    }
  }, [page])

  const containerRef = useRef<any>(null)

  useEffect(() => {
    const container = containerRef.current
    const handleScroll = () => {
      if (
        container &&
        container.scrollTop + container.clientHeight >= container.scrollHeight - 10
      ) {
        setPage((prevPage) => prevPage + 1)
      }
    }

    if (container) {
      container.addEventListener('scroll', handleScroll)
    }

    return () => {
      if (container) {
        container.removeEventListener('scroll', handleScroll)
      }
    }
  }, [recentActivities])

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
            <div className='activity-log-container' ref={containerRef}>
              {recentActivities.map((activity: Activity, index: number) => (
                <ActivityCard activity={activity} index={index} length={recentActivities?.length} />
              ))}
            </div>
          </div>
        </div>
      </div>
    </>
  )
}
