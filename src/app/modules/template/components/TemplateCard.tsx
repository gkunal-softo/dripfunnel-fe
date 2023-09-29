import React from 'react'
import '../styles/_template.scss'
import {toAbsoluteUrl} from '../../../../_metronic/helpers'
import {useNavigate} from 'react-router-dom'
import {useIntl} from 'react-intl'

export function TemplateCard({btnText, thumbnailImg}: {btnText: string; thumbnailImg: string}) {
  const navigate = useNavigate()
  const {formatMessage} = useIntl()
  return (
    <>
      <div className='Template-Card-Wrapper mt-5'>
        <div className='card'>
          <p className='edit-icon bg-white text-dark p-2 rounded'>
            {formatMessage({id: 'Last edited : '})}
            <span>Sep 9, 2023</span>
          </p>
          <p className='img-title text-light p-2 rounded' style={{backgroundColor: '#ff8f55'}}>
            {formatMessage({id: 'DripFunnel'})}
          </p>
          <img
            className='delete-icon cursor-pointer'
            src={toAbsoluteUrl('/media/icons/investor-updates/deleteRed.svg')}
            alt='delete'
            height='20px'
            width='20px'
          />
          <img src={thumbnailImg} className='img-fluid' alt='Card' />
          <div className='template-card-body'>
            <div className='py-5 d-flex align-items-center justify-content-between '>
              <h5 className='card-title px-2'>{btnText}</h5>

              <button className='btn btn-outline p-3 text-center ms-2'>
                <div
                  className='d-flex justify-space-between cursor-pointer'
                  onClick={() => navigate(':workflowId')}
                >
                  <img
                    src={toAbsoluteUrl('/media/icons/duotune/general/pencil.svg')}
                    alt='delete'
                    height='20px'
                    width='20px'
                    className='me-2'
                  />
                  <span>{formatMessage({id: 'View/Edit'})}</span>
                </div>
              </button>
            </div>
            <div className='d-flex justify-content-start fw-light'>
              {formatMessage({id: 'Saved on :'})}
              <span className='ms-1'>July 23, 2023</span>
            </div>
          </div>
        </div>
      </div>
    </>
  )
}
