import React from 'react'
import {useIntl} from 'react-intl'
import '../../styles/_campaign.scss'
import {ToolTipUI} from '../../../widgets/components/UI/ToolTipUI'

export const WorkflowCards = ({
  name,
  user,
  img,
  selectedCardId,
  cardId,
}: {
  name: string
  user: any
  img: string
  selectedCardId: string
  cardId: string
}) => {
  const {formatMessage} = useIntl()
  return (
    <>
      <div className='workflow-Card-Wrapper mt-5'>
        <div className={`${selectedCardId === cardId ? 'selected-card-workflow' : ''} card`}>
          <p className='edit-icon text-white p-2 rounded card-top-text'>
            {user ? user.firstName : formatMessage({id: 'DripFunnel'})}
          </p>
          <img src={img} className='img-fluid' alt='Card' />
          <div className='workflow-card-body'>
            <div className='py-2 d-flex align-items-center justify-content-between '>
              <h5 className='card-title px-2'>{name}</h5>
              <ToolTipUI
                tooltipText={formatMessage({
                  id: 'GLOBAL.TOOLTIP.CAMPAIGN.CARD_SELECT',
                })}
              />
            </div>
          </div>
        </div>
      </div>
    </>
  )
}
