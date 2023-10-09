import React, {Dispatch, SetStateAction, useEffect, useState} from 'react'
import '../../styles/_campaign.scss'
import {WorkflowCards} from './WorkflowCards'
import {getAllWorkflow} from '../../core/_requests'
export const SelectWorkflowPage = ({
  setSaveBtnWorkflow,
}: {
  setSaveBtnWorkflow: Dispatch<SetStateAction<boolean>>
}) => {
  const cardData = [
    {
      id: '0',
      cardName: 'Template 1',
    },
    {
      id: '1',
      cardName: 'Template 2',
    },
    {
      id: '2',
      cardName: 'Template 3',
    },
    {
      id: '3',
      cardName: 'Template 4',
    },
  ]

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
      console.log(data, ' data')
    } catch (error: any) {
      console.log(error)
    }
  }

  useEffect(() => {
    getWorkFlow()
  }, [])

  return (
    <>
      <div className='gap-2'>
        <div className='row g-6 g-xl-9 p-5'>
          {cardData.map((item) => (
            <div className='col-md-5 col-xl-3 '>
              <button className='btn p-0 m-0' onClick={() => selectWorkFlow(item.id)} key={item.id}>
                <WorkflowCards
                  name={item.cardName}
                  img='https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQTSkYU3RPFcs82FOb5BpbhBnkKyEiq_biNVQ&usqp=CAU'
                  selectedCardId={selectedCardId}
                  cardId={item.id}
                />
              </button>
            </div>
          ))}
        </div>
      </div>
    </>
  )
}
