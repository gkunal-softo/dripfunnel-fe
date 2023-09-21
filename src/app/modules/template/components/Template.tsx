import React,{useState} from 'react'
import {useIntl} from 'react-intl'
import '../styles/_template.scss'
import {TemplateCard} from './TemplateCard'
import {PageTitle} from '../../../../../src/_metronic/layout/core/index'
import {toAbsoluteUrl} from '../../../../_metronic/helpers'
import { TemplateModal } from './TemplateModal'

export function Template() {
  const {formatMessage} = useIntl()
  const [templateModal,setTemplateModal]=useState<boolean>(false)
  return (
    <>
      <PageTitle
        // breadcrumbs={<></>}
        description={formatMessage({id: 'Activity'})}
      >
        {formatMessage({id: 'Activity'})}
      </PageTitle>
      <div className='d-flex justify-content-between align-items-center template-main-wrapper'>
        <button className='btn p-0 m-0' onClick={()=>setTemplateModal(true)}>
          <TemplateCard
            btnText='Template 1'
            thumbnailImg={toAbsoluteUrl('/media/illustrations/misc/upgrade-dark.svg')}
          />
        </button>
        <button className='btn p-0 m-0' onClick={()=>setTemplateModal(true)}>
          <TemplateCard
            btnText='Template 2'
            thumbnailImg={toAbsoluteUrl('/media/illustrations/misc/upgrade-dark.svg')}
          />
        </button>{' '}
        <button className='btn p-0 m-0' onClick={()=>setTemplateModal(true)}>
          <TemplateCard
            btnText='Template 3'
            thumbnailImg={toAbsoluteUrl('/media/illustrations/misc/upgrade-dark.svg')}
          />
        </button>
        <button className='btn p-0 m-0' disabled onClick={()=>setTemplateModal(true)}>
          <TemplateCard
            btnText='Template 4'
            thumbnailImg={toAbsoluteUrl('/media/icons/duotune/arrows/arr075.svg')}
          />
        </button>
      </div>
      <TemplateModal
      openTemplateModal={templateModal}
      setOpenTemplateModal={setTemplateModal}
      />
    </>
  )
}
