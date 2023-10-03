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

export function Template() {
  const {formatMessage} = useIntl()

  interface user {
    userId: number
    firstName: string
    lastName: string
  }
  interface workflow {
    workflowId: number
    name: string
    createdAt: string
    updatedAt: string
    teamId: number
    user: user
    firstStepId: number
  }
  // useStates
  const [workflowData, setWorkflowData] = useState<workflow[]>([])
  const [openCreateWorkflowModal, setOpenCreateWorkflowModal] = useState<boolean>(false)
  const [workflowName, setWorkflowName] = useState<string>('')
  const [workflowNameErr, setWorkflowNameErr] = useState<boolean>(false)
  const [creatingWorkflow, setCreatingWorkflow] = useState<boolean>(false)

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
        data: {success, errors},
      } = await addNewWorkflow(name)
      if (success) {
        setOpenCreateWorkflowModal(false)
        setCreatingWorkflow(false)
        setWorkflowName('')
        getAllWorkflowsData()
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
  console.log(workflowData)
  return (
    <>
      <div className='d-flex justify-content-between'>
        <div>
          <PageTitle
            // breadcrumbs={<></>}
            description={formatMessage({id: 'Workflow'})}
          >
            {formatMessage({id: 'Workflow'})}
          </PageTitle>
        </div>
        <button
          onClick={() => setOpenCreateWorkflowModal(true)}
          className='mt-n7 border border-primary btn btn-primary height-36 d-flex align-items-center font-size-13'
        >
          {formatMessage({id: 'Add Workflow'})}
        </button>
      </div>
      <div className='gap-3'>
        <div className='row g-6 g-xl-9 p-5'>
          {workflowData?.map((cardData: workflow) => (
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
            />
          ))}
        </div>
        {/* <div>
          <TemplateCard
            btnText='Template 2'
            thumbnailImg={toAbsoluteUrl('/media/illustrations/misc/upgrade-dark.svg')}
          />
        </div>
        <div>
          <TemplateCard
            btnText='Template 3'
            thumbnailImg={toAbsoluteUrl('/media/illustrations/misc/upgrade-dark.svg')}
          />
        </div>
        <div>
          <TemplateCard
            btnText='Template 4'
            thumbnailImg={toAbsoluteUrl('/media/icons/duotune/arrows/arr075.svg')}
          />
        </div> */}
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
    </>
  )
}
