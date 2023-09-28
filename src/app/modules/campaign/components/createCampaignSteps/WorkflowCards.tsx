import React from 'react'
import {toAbsoluteUrl} from '../../../../../_metronic/helpers'
import {useIntl} from 'react-intl'
import '../../styles/_campaign.scss'
import {ToolTipUI} from '../../../widgets/components/UI/ToolTipUI'

export const WorkflowCards = ({name,img}:{name:string,img:string}) => {
    const {formatMessage} = useIntl()
  return (
    <>
    <div className='workflow-Card-Wrapper mt-5'>
        <div className='card'>
          <p className='edit-icon text-white p-2 rounded card-top-text'>
            {formatMessage({id: 'DripFunnel'})}
          </p>
          <img
            className='delete-icon cursor-pointer'
            src={toAbsoluteUrl('/media/icons/investor/delete.svg')}
            alt='delete'
            height='20px'
            width='20px'
          />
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
