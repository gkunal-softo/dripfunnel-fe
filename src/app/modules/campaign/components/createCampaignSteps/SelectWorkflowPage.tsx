import React, {Dispatch, SetStateAction, useEffect, useState} from 'react'
import '../../styles/_campaign.scss'
import {WorkflowCards} from './WorkflowCards'
import {createWorkFlow, getAllWorkflow, getCampaign} from '../../core/_requests'
import {workflowAction} from '../../../template/core/models/_treeStructure'
import {useIntl} from 'react-intl'
import {useNavigate, useParams} from 'react-router-dom'
import Tabs, {Tab} from 'react-best-tabs'
import {toast} from 'react-toastify'
import NoDataPage from '../../../widgets/components/NoDataPage'
import {templateStatus, templateType} from '../../core/_constants'
import {Spinner} from '../../../widgets/components/General/Spinner'
import {PageHeading} from '../../../template/components/PageHeading'
import {profileBreadCrumbs} from '../../../profile/core/_constants'
import {BasicButton} from '../../../widgets/components/UI/BasicButton'
import {KTSVG, toAbsoluteUrl} from '../../../../../_metronic/helpers'
export const SelectWorkflowPage = ({
  setSaveBtnWorkflow,
  saveBtnWorkflow,
  prevStep,
  submitStep,
  campaignName,
}: {
  setSaveBtnWorkflow: Dispatch<SetStateAction<boolean>>
  saveBtnWorkflow: any
  prevStep: any
  submitStep: any
  campaignName: string | undefined
}) => {
  const [systemTemplates, setSystemTemplates] = useState<workflowAction[]>([])
  const [userTemplates, setUserTemplates] = useState<workflowAction[]>([])
  const {formatMessage} = useIntl()
  const navigate = useNavigate()
  const {campaignId} = useParams()
  const [key, setKey] = useState(1)
  const [selectedCardId, setSelectedCardId] = useState<string>('')
  const [loader, setLoader] = useState<boolean>()

  const selectWorkFlow = (id: string) => {
    setSaveBtnWorkflow(false)
    setSelectedCardId(id)
  }

  const getSystemTemplates = async () => {
    try {
      setLoader(true)
      const {
        data: {data: data, success, errors},
      } = await getAllWorkflow(templateType.SYSTEM, templateStatus.COMPLETE)
      if (success) {
        setSystemTemplates(data)
        setLoader(false)
      } else {
        setLoader(false)
        errors.forEach((error: string) => {
          toast.error(formatMessage({id: error}))
        })
      }
    } catch (error: any) {
      setLoader(false)
      console.log(error)
    }
  }

  const getUserTemplates = async () => {
    try {
      setLoader(true)
      const {
        data: {data: data, success, errors},
      } = await getAllWorkflow(templateType.USER, templateStatus.COMPLETE)
      if (success) {
        setUserTemplates(data)
        setLoader(false)
      } else {
        setLoader(false)
        errors.forEach((error: string) => {
          toast.error(formatMessage({id: error}))
        })
      }
    } catch (error: any) {
      setLoader(false)
      console.log(error)
    }
  }

  const selectWorkflow = async () => {
    try {
      if (campaignId) {
        const campaignIdAsNumber = parseInt(campaignId, 10)
        const selectCard = parseInt(selectedCardId)
        const {
          data: {data: data, success, errors},
        } = await createWorkFlow(campaignIdAsNumber, selectCard)
        if (success) {
          submitStep()
          toast.success(formatMessage({id: 'Template Selected successfully'}))
        } else {
          errors.forEach((error: string) => {
            toast.error(formatMessage({id: error}))
          })
        }
      } else {
        toast.error(formatMessage({id: 'Campaign id not found'}))
      }
    } catch (error: any) {
      console.log(error)
    }
  }

  useEffect(() => {
    getSystemTemplates()
  }, [])

  return (
    <>
      <div className='gap-2 w-100 p-8'>
        <PageHeading
          title={formatMessage({id: 'Select a template'})}
          description={formatMessage({
            id: 'A campaign is a series of steps related to processing data. It is similar to the closely related concept of a business process.',
          })}
          tooltipText={formatMessage({id: 'GLOBAL.TOOLTIP.CAMPAIGNS.SELECT_TEMPLATE'})}
          breadcrumbs={profileBreadCrumbs}
          breadcrumbTitle={
            formatMessage({id: 'Campaign'}) + ` - ${campaignName} - Select a template`
          }
        ></PageHeading>
        <div className='row g-6 g-xl-9'>
          <Tabs
            activeTab={1}
            className='font-size-14 mt-7 px-2'
            ulClassName='text-black dark-border setting-tabs'
            activityClassName='active-primary initial-width'
            onClick={(event, tab) => {
              setKey(tab)
              if (tab === 1) {
                getSystemTemplates()
              } else if (tab === 2) {
                getUserTemplates()
              }
            }}
          >
            {
              <Tab
                title={formatMessage({id: 'System Templates'})}
                className={`mr-3 mt-2`}
                key={key}
              >
                <div>
                  <div className='gap-3'>
                    <div className='row g-6 g-xl-9 p-5'>
                      {!loader ? (
                        !systemTemplates.length ? (
                          <NoDataPage
                            noDataText={formatMessage({
                              id: 'Oops!! The screen is currently empty.',
                            })}
                          />
                        ) : (
                          systemTemplates?.map((item: workflowAction) => (
                            <div className='col-md-5 col-xl-3' key={item.workflowId}>
                              <button
                                className='btn p-0 m-0 w-100'
                                onClick={() => selectWorkFlow(item.workflowId)}
                              >
                                <WorkflowCards
                                  name={item.name}
                                  user={item.user}
                                  thumbnailImg={toAbsoluteUrl(
                                    '/media/illustrations/misc/workflowImg.svg'
                                  )}
                                  selectedCardId={selectedCardId}
                                  cardId={item.workflowId}
                                  saveOn={item.updatedAt ? item.updatedAt : ''}
                                />
                              </button>
                            </div>
                          ))
                        )
                      ) : (
                        <div className='spinner'>
                          <Spinner />
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              </Tab>
            }
            <Tab title={formatMessage({id: 'User Templates'})} className={`mr-3 mt-2`}>
              <div>
                <div className='gap-3'>
                  <div className='row g-6 g-xl-9 p-5'>
                    {loader ? (
                      <div className='spinner'>
                        <Spinner />
                      </div>
                    ) : !userTemplates.length ? (
                      <NoDataPage
                        noDataText={formatMessage({id: 'Oops!! The screen is currently empty.'})}
                      />
                    ) : (
                      userTemplates?.map((item: workflowAction) => (
                        <div className='col-md-5 col-xl-3' key={item.workflowId}>
                          <button
                            className='btn p-0 m-0 w-100'
                            onClick={() => selectWorkFlow(item.workflowId)}
                          >
                            <WorkflowCards
                              name={item.name}
                              user={item.user}
                              thumbnailImg={toAbsoluteUrl(
                                '/media/illustrations/misc/workflowImg.svg'
                              )}
                              selectedCardId={selectedCardId}
                              cardId={item.workflowId}
                              saveOn={item.updatedAt ? item.updatedAt : ''}
                            />
                          </button>
                        </div>
                      ))
                    )}
                  </div>
                </div>
              </div>
            </Tab>
          </Tabs>

          <div className='d-flex flex-stack pt-10'>
            <div className='d-flex gap-6 justify-content-end w-100'>
              <BasicButton
                height='40px'
                border='1px solid var(--orange-color)'
                color='#fff'
                textColor='var(--orange-color)'
                padding='12px 16px'
                onClick={prevStep}
                buttonText='Go Back'
                minWidth={56}
              />
              <BasicButton
                height='40px'
                border='1px solid var(--orange-color)'
                color='#fff'
                textColor='var(--orange-color)'
                padding='12px 16px'
                onClick={() => navigate('/updates/templates')}
                buttonText='Cancel'
                minWidth={56}
              />

              <BasicButton
                height='40px'
                border='none'
                color='#e88b5b'
                textColor='white'
                padding='12px 24px'
                buttonText='Select template'
                minWidth={56}
                onClick={selectWorkflow}
                disabled={saveBtnWorkflow}
              />
            </div>
          </div>
        </div>
      </div>
    </>
  )
}
