import React, { Dispatch, SetStateAction } from 'react'
import '../../styles/_campaign.scss'
import { WorkflowCards } from './WorkflowCards'
export const SelectWorkflowPage = ({setSaveBtnWorkflow}:{setSaveBtnWorkflow:Dispatch<SetStateAction<boolean>>}) => {

    const cardData=[
        {
            id:'0',
            cardName:'Template 1',
        },
        {
            id:'1',
            cardName:'Template 2',
        },
        {
            id:'2',
            cardName:'Template 3',
        },
        {
            id:'3',
            cardName:'Template 4',
        },
    ];
    const selectWorkFlow=()=>{
        setSaveBtnWorkflow(true)
    }
  return (
    <>
    <div className='container d-flex justify-content-between align-items-center workflow-main-wrapper gap-2'>
        {cardData.map((item)=>(
        <button className='btn p-0 m-0' onClick={()=>selectWorkFlow()} key={item.id}>
          <WorkflowCards
          name={item.cardName}
          img='https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQTSkYU3RPFcs82FOb5BpbhBnkKyEiq_biNVQ&usqp=CAU'
          />
          </button>
))}
      </div>
    </>
  )
}
