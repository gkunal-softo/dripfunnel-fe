import React, {useState} from 'react'
import {useIntl} from 'react-intl'
import '../styles/_template.scss'
import {TemplateCard} from './TemplateCard'
import {PageTitle} from '../../../../../src/_metronic/layout/core/index'
import {toAbsoluteUrl} from '../../../../_metronic/helpers'
import {getAllWorkflows, addNewWorkflow} from '../core/_requests'
import {useEffect} from 'react'
import {toast} from 'react-toastify'
import {AddNewWorkflowModal} from '../view/AddNewWorkflowModal'
import {workflow} from '../core/models/_workflowCard'
import {useNavigate} from 'react-router-dom'
import Tabs, {Tab} from 'react-best-tabs'

export function Template() {
  const {formatMessage} = useIntl()
  const navigate = useNavigate()
  // useStates
  const [workflowData, setWorkflowData] = useState<workflow[]>([])
  const [openCreateWorkflowModal, setOpenCreateWorkflowModal] = useState<boolean>(false)
  const [workflowName, setWorkflowName] = useState<string>('')
  const [workflowNameErr, setWorkflowNameErr] = useState<boolean>(false)
  const [creatingWorkflow, setCreatingWorkflow] = useState<boolean>(false)
  const [key, setKey] = useState(1)

  const getAllWorkflowsData = async () => {
    try {
      const {
        data: {data, success, errors},
      } = await getAllWorkflows()

      if (success) {
        setWorkflowData(data)
      } else {
        errors.forEach((error: string) => {
          toast.error(formatMessage({id: error}))
        })
      }
    } catch (err) {
      console.log(err)
    }
  }

  const handleAddNewWorkflow = async (name: string) => {
    if (!name) {
      setWorkflowNameErr(true)
      return
    }
    try {
      setCreatingWorkflow(true)
      const {
        data: {data, success, errors},
      } = await addNewWorkflow(name)
      if (success) {
        setOpenCreateWorkflowModal(false)
        setCreatingWorkflow(false)
        setWorkflowName('')
        getAllWorkflowsData()
        navigate(`${data.workflowId}`)
      } else {
        errors.forEach((error: string) => {
          toast.error(formatMessage({id: error}))
        })
        setCreatingWorkflow(false)
      }
    } catch (err) {
      console.log(err)
    }
  }
  useEffect(() => {
    getAllWorkflowsData()
  }, [])
  const workflowsWithUserId = workflowData.filter((cardData) => cardData.user !== null)
  const workflowsWithoutUserId = workflowData.filter((cardData) => cardData.user === null)

  return (
    <>
      <div className='d-flex justify-content-between'>
        <div>
          <PageTitle description={formatMessage({id: 'Workflow'})}>
            {formatMessage({id: 'Workflow'})}
          </PageTitle>
        </div>
      </div>

      <Tabs
        activeTab={1}
        className='font-size-13'
        ulClassName='text-muted  dark-border setting-tabs'
        activityClassName='bg-primary'
        onClick={(event, tab) => setKey(tab)}
      >
        {
          <Tab title={formatMessage({id: 'System Templates'})} className={`mr-3 mt-2`} key={key}>
            <div>
              <div className='gap-3'>
                <div className='row g-6 g-xl-9 p-5'>
                  {workflowsWithoutUserId?.map((cardData: workflow) => (
                    <TemplateCard
                      btnText={cardData?.name}
                      thumbnailImg={toAbsoluteUrl('/media/illustrations/misc/upgrade-dark.svg')}
                      lastEditedDate={cardData?.updatedAt}
                      creationDate={cardData?.createdAt}
                      workflowId={cardData?.workflowId}
                      userfirstName={cardData?.user?.firstName}
                      userLastName={cardData?.user?.lastName}
                      userId={cardData?.user?.userId}
                      teamId={cardData?.teamId}
                      firstStepId={cardData?.firstStepId}
                      getAllWorkflowsData={getAllWorkflowsData}
                    />
                  ))}
                </div>
              </div>
            </div>
          </Tab>
        }
        <Tab title={formatMessage({id: 'User Templates'})} className={`mr-3 mt-2`}>
          <div className='d-flex justify-content-between'>
            <div></div>
            <button
              onClick={() => setOpenCreateWorkflowModal(true)}
              className='mt-5 border border-primary btn btn-primary height-36 d-flex align-items-center font-size-13'
            >
              {formatMessage({id: 'Add Workflow'})}
            </button>
          </div>
          <div>
            <div className='gap-3'>
              <div className='row g-6 g-xl-9 p-5'>
                {workflowsWithUserId?.map((cardData: workflow) => (
                  <TemplateCard
                    btnText={cardData?.name}
                    thumbnailImg={toAbsoluteUrl('/media/illustrations/misc/upgrade-dark.svg')}
                    lastEditedDate={cardData?.updatedAt}
                    creationDate={cardData?.createdAt}
                    workflowId={cardData?.workflowId}
                    userfirstName={cardData?.user?.firstName}
                    userLastName={cardData?.user?.lastName}
                    userId={cardData?.user?.userId}
                    teamId={cardData?.teamId}
                    firstStepId={cardData?.firstStepId}
                    getAllWorkflowsData={getAllWorkflowsData}
                    status={cardData?.status}
                  />
                ))}
              </div>
            </div>
          </div>
          <AddNewWorkflowModal
            openCreateWorkflowModal={openCreateWorkflowModal}
            setOpenCreateWorkflowModal={setOpenCreateWorkflowModal}
            workflowName={workflowName}
            setWorkflowName={setWorkflowName}
            handleAddNewWorkflow={handleAddNewWorkflow}
            workflowNameErr={workflowNameErr}
            setWorkflowNameErr={setWorkflowNameErr}
            creatingWorkflow={creatingWorkflow}
          />
        </Tab>
      </Tabs>
    </>
  )
}
