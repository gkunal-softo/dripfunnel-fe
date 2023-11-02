import React, {useEffect, useState} from 'react'
import {useIntl} from 'react-intl'
import '../../styles/_campaign.scss'
import '../../../template/styles/_template.scss'

export const WorkflowCards = ({
  name,
  user,
  thumbnailImg,
  selectedCardId,
  cardId,
  saveOn,
}: {
  name: string
  user: any
  thumbnailImg: string
  selectedCardId: string
  cardId: string
  saveOn: string
}) => {
  const {formatMessage} = useIntl()
  const [date, setDate] = useState('')
  useEffect(() => {
    const originalDate = new Date(saveOn)
    const formattedDate = originalDate.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
    })
    setDate(formattedDate)
  }, [])
  return (
    <>
      <div className='workflow-Card-Wrapper mt-5'>
        <div className={`${selectedCardId === cardId ? 'selected-card-workflow' : ''} card`}>
          {/* <p className='edit-icon text-white p-2 rounded card-top-text'>
            {user ? user.firstName : formatMessage({id: 'DripFunnel'})}
          </p> */}
          <img src={thumbnailImg} className='img-fluid m-8' alt='Card' />
          <div className='workflow-card-body'>
            <div className='py-2 d-flex align-items-start flex-column justify-content-start '>
              <h5 className='mb-3'>{name}</h5>
              <h6>Save On : {date}</h6>
            </div>
          </div>
        </div>
      </div>
    </>
  )
}
