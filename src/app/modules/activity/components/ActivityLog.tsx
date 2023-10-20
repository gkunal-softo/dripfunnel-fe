import {useIntl} from 'react-intl'
import '../styles/_activity.scss'
import {PageTitle} from '../../../../../src/_metronic/layout/core/index'
// @ts-ignore
import {ActivityCard} from './ActivityCard'
import {useEffect, useRef, useState} from 'react'
import {getAllCampaign, getAllUsersOfTeam, getUserActivityLogs} from '../core/_requests'
import {Activity} from '../core/models/Activity'
import {Spinner} from '../../widgets/components/General/Spinner'
import NoDataPage from '../../widgets/components/NoDataPage'
import {toast} from 'react-toastify'

export function ActivityLog() {
  const {formatMessage} = useIntl()
  const [page, setPage] = useState<number>(1)
  const [totalActivityCount, setTotalActivityCount] = useState<number>(0)
  const [recentActivities, setRecentActivities] = useState<Activity[]>([])
  const [userList, setUserList] = useState<any[]>([])
  const [campaignList, setCampaignList] = useState<any[]>([])
  const [selectedUserId, setSelectedUserId] = useState<number>(0)
  const [selectedCampaignId, setSelectedCampaignId] = useState<number>(0)
  const [pageLength, setPageLength] = useState<number>(10)
  const [loader, setLoader] = useState<boolean>(true)

  useEffect(() => {
    if ((recentActivities.length < totalActivityCount || page === 1) && pageLength === 10) {
      const getActivityLogs = async () => {
        try {
          setLoader(true)
          const {
            data: {data: data, success, errors},
          } = await getUserActivityLogs(page, selectedCampaignId, selectedUserId)
          if (success) {
            const {activities, totalActivityCount} = data
            setPageLength(activities.length)
            setTotalActivityCount(totalActivityCount)
            setRecentActivities((prevData: any) => [...prevData, ...activities])
            setLoader(false)
          } else {
            errors.forEach((error: string) => {
              toast.error(formatMessage({id: error}))
            })
          }
        } catch (error: any) {
          setLoader(false)
          console.log(error)
        }
      }
      getActivityLogs()
    }
  }, [page, selectedUserId, selectedCampaignId])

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

  const getAllUsers = async () => {
    try {
      const {
        data: {data: data, success, errors},
      } = await getAllUsersOfTeam()
      if (success) {
        setUserList([{userId: 0, userName: 'All users'}])
        const newData = data.map((user: any) => ({
          userId: user.userId,
          userName: user.firstName,
        }))
        setUserList((prev: any) => [...prev, ...newData])
      } else {
        errors.forEach((error: string) => {
          toast.error(formatMessage({id: error}))
        })
      }
    } catch (error: any) {
      console.log(error)
    }
  }

  const getAllCampaignList = async () => {
    try {
      const {
        data: {data: data, success, errors},
      } = await getAllCampaign()
      if (success) {
        setCampaignList([{campaignId: 0, campaignName: 'All campaign'}])
        const newData = data.map((campaign: any) => ({
          campaignId: campaign?.campaignId,
          campaignName: campaign?.name,
        }))
        setCampaignList((prev) => [...prev, ...newData])
      } else {
        errors.forEach((error: string) => {
          toast.error(formatMessage({id: error}))
        })
      }
    } catch (error: any) {
      console.log(error)
    }
  }

  useEffect(() => {
    getAllCampaignList()
    getAllUsers()
  }, [])

  const handleUserList = (e: any) => {
    setRecentActivities([])
    setTotalActivityCount(0)
    setPageLength(10)
    setSelectedUserId(parseInt(e.target.value))
    setPage(1)
  }

  const handleCampaignList = (e: any) => {
    setRecentActivities([])
    setTotalActivityCount(0)
    setPageLength(10)
    setSelectedCampaignId(parseInt(e.target.value))
    setPage(1)
  }

  return (
    <>
      {loader ? (
        <Spinner />
      ) : (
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
                <div className='d-md-flex justify-content-md-end gap-4'>
                  <div className='w-md-25'>
                    <select
                      name=''
                      id=''
                      className=' form-select mb-3 height-36px d-flex align-items-center font-weight-400 font-size-12 cursor-pointer pb-2'
                      value={selectedUserId}
                      onChange={(e) => handleUserList(e)}
                    >
                      {userList.map(({userId, userName}: any) => (
                        <option value={userId} key={userId}>
                          {userName}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div className='w-md-25'>
                    <select
                      name=''
                      id=''
                      className=' form-select mb-3 height-36px d-flex align-items-center font-weight-400 font-size-12 cursor-pointer pb-2'
                      value={selectedCampaignId}
                      onChange={(e) => handleCampaignList(e)}
                    >
                      {campaignList?.map(({campaignId, campaignName}: any) => (
                        <option value={campaignId} key={campaignId}>
                          {campaignName}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>
                <div className='pt-6'>
                  <h1 className='activity-heading fw-bold fs-4 text-dark mb-4'>
                    {formatMessage({id: 'Recent Activity'})}
                  </h1>
                </div>

                {!recentActivities.length ? (
                  <NoDataPage />
                ) : (
                  <div className='activity-log-container' ref={containerRef}>
                    {recentActivities.map((activity: Activity, index: number) => (
                      <ActivityCard
                        activity={activity}
                        index={index}
                        length={recentActivities?.length}
                        isCampaign={false}
                      />
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>
        </>
      )}
    </>
  )
}
