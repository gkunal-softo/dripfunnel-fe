import React, {useState} from 'react'
import {useIntl} from 'react-intl'
import '../styles/_template.scss'
import {TemplateCard} from './TemplateCard'
import {PageTitle} from '../../../../../src/_metronic/layout/core/index'
import {toAbsoluteUrl} from '../../../../_metronic/helpers'
import {getAllWorkflows} from '../core/_requests'
import {useEffect} from 'react'
import {toast} from 'react-toastify'

export function Template() {
  const {formatMessage} = useIntl()
  // useStates
  const [workflowData, setWorkflowData] = useState<any>([])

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
        <button className='mt-n7 border border-primary btn btn-primary height-36 d-flex align-items-center font-size-13'>
          {formatMessage({id: 'Add Workflow'})}
        </button>
      </div>
      <div className='d-flex justify-content-between align-items-center template-main-wrapper gap-3'>
        {workflowData?.map((cardData: any) => (
          <div>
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
          </div>
        ))}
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
    </>
  )
}
