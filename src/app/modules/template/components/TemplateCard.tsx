import React from 'react'
import '../styles/_template.scss'
import {toAbsoluteUrl} from '../../../../_metronic/helpers'

export function TemplateCard({btnText, thumbnailImg}: {btnText: string; thumbnailImg: string}) {
  return (
    <>
      <div className='Template-Card-Wrapper mt-5'>
        <div className='card'>
          <p className='edit-icon bg-white text-dark p-2 rounded'>
            Last edited : <span>Sep 9, 2023</span>
          </p>
          <p
            className='img-title text-light p-2 rounded'
            style={{backgroundColor: 'rgb(99 122 137)'}}
          >
            DripFunnel
          </p>
          <img
            className='delete-icon'
            src={toAbsoluteUrl('media/icons/investor/delete.svg')}
            alt='delete'
            height='20px'
            width='20px'
          />
          <img src={thumbnailImg} className='img-fluid' alt='Card' />
          <div className='template-card-body'>
            <div className='py-5 d-flex align-items-center justify-content-between '>
              <h5 className='card-title px-2'>{btnText}</h5>

              <button className='btn btn-outline p-3 text-center ms-2'>
                <div className='d-flex justify-space-between'>
                  <img
                    src={toAbsoluteUrl('media/icons/duotune/general/pencil.svg')}
                    alt='delete'
                    height='20px'
                    width='20px'
                    className='me-2'
                  />
                  <span>View/Edit</span>
                </div>
              </button>
            </div>
            <div className='d-flex justify-content-start fw-light'>
              Saved on :<span className='ms-1'>July 23, 2023</span>
            </div>
            <a
              href='example.com'
              className='d-flex justify-content-start ms-0 mt-2 link-dark fw-lighter view-template-btn'
            >
              Preview
            </a>
          </div>
        </div>
      </div>
    </>
  )
}
