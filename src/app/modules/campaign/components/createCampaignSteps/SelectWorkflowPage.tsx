import React, {Dispatch, SetStateAction, useEffect, useState} from 'react'
import '../../styles/_campaign.scss'
import {WorkflowCards} from './WorkflowCards'
import {createWorkFlow, getAllWorkflow} from '../../core/_requests'
import {workflowAction} from '../../../template/core/models/_treeStructure'
import {useIntl} from 'react-intl'
import {useNavigate, useParams} from 'react-router-dom'
export const SelectWorkflowPage = ({
  setSaveBtnWorkflow,
  saveBtnWorkflow,
  prevStep,
  submitStep,
}: {
  setSaveBtnWorkflow: Dispatch<SetStateAction<boolean>>
  saveBtnWorkflow: any
  prevStep: any
  submitStep: any
}) => {
  const [workFlowData, setWorkFlowData] = useState<workflowAction[]>([])
  const {formatMessage} = useIntl()
  const navigate = useNavigate()
  const {campaignId} = useParams()

  // useStates
  const [selectedCardId, setSelectedCardId] = useState<string>('')
  const selectWorkFlow = (id: string) => {
    setSaveBtnWorkflow(true)
    setSelectedCardId(id)
  }

  const getWorkFlow = async () => {
    try {
      const {
        data: {data: data, success},
      } = await getAllWorkflow()
      if (success) {
        setWorkFlowData(data)
        // console.log(data)
      }
    } catch (error: any) {
      console.log(error)
    }
  }

  const selectWorkflow = async () => {
    try {
      if (campaignId) {
        const campaignIdAsNumber = parseInt(campaignId, 10)
        const selectCard = parseInt(selectedCardId)
        const {
          data: {data: data, success},
        } = await createWorkFlow(campaignIdAsNumber, selectCard)
        if (success) {
          submitStep()
        }
      }
    } catch (error: any) {
      console.log(error, 'errr')
    }
  }

  useEffect(() => {
    getWorkFlow()
  }, [])

  return (
    <>
      <div className='gap-2 w-100'>
        <div className='row g-6 g-xl-9 p-5'>
          {workFlowData &&
            workFlowData.map((item: workflowAction) => (
              <div className='col-md-5 col-xl-3 '>
                <button
                  className='btn p-0 m-0'
                  onClick={() => selectWorkFlow(item.workflowId)}
                  key={item.workflowId}
                >
                  <WorkflowCards
                    name={item.name}
                    user={item.user}
                    img='https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQTSkYU3RPFcs82FOb5BpbhBnkKyEiq_biNVQ&usqp=CAU'
                    selectedCardId={selectedCardId}
                    cardId={item.workflowId}
                  />
                </button>
              </div>
            ))}
          <div className='d-flex flex-stack pt-10'>
            <div className='d-flex gap-6 justify-content-end w-100'>
              <button
                type='button'
                className='btn btn-lg btn-light me-3 w-md-auto w-50 border font-size-13 font-weight-400'
                // data-kt-stepper-action='previous'
                onClick={prevStep}
              >
                {formatMessage({id: 'Go Back'})}
              </button>
              <button
                type='button'
                className={`${
                  saveBtnWorkflow ? '' : 'disabled'
                } btn btn-primary text-white fw-bold w-md-auto w-50 font-size-13 font-weight-400`}
                onClick={selectWorkflow}
              >
                {formatMessage({id: 'Select'})}
              </button>
              <button
                type='button'
                className='border border-primary btn text-primary w-md-auto w-50 font-size-13 font-weight-400'
                onClick={() => navigate('/updates/templates')}
              >
                {formatMessage({id: 'Discard'})}
              </button>
            </div>
          </div>
        </div>
      </div>
    </>
  )
}
