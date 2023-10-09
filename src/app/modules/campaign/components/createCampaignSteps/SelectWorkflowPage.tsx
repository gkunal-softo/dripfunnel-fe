import React, {Dispatch, SetStateAction, useEffect, useState} from 'react'
import '../../styles/_campaign.scss'
import {WorkflowCards} from './WorkflowCards'
import {getAllWorkflow} from '../../core/_requests'
import {workflowAction} from '../../../template/core/models/_treeStructure'
export const SelectWorkflowPage = ({
  setSaveBtnWorkflow,
}: {
  setSaveBtnWorkflow: Dispatch<SetStateAction<boolean>>
}) => {
  const [workFlowData, setWorkFlowData] = useState<workflowAction[]>([])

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
      }
    } catch (error: any) {
      console.log(error)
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
        </div>
      </div>
    </>
  )
}
