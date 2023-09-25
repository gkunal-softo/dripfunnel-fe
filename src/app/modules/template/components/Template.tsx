import React,{useState} from 'react'
import {useIntl} from 'react-intl'
import '../styles/_template.scss'
import {TemplateCard} from './TemplateCard'
import {PageTitle} from '../../../../../src/_metronic/layout/core/index'
import {toAbsoluteUrl} from '../../../../_metronic/helpers'

export function Template() {
  const {formatMessage} = useIntl()
  return (
    <>
      <PageTitle
        // breadcrumbs={<></>}
        description={formatMessage({id: 'Activity'})}
      >
        {formatMessage({id: 'Activity'})}
      </PageTitle>
      <div className='d-flex justify-content-between align-items-center template-main-wrapper gap-3'>
        <div>
          <TemplateCard
            btnText='Template 1'
            thumbnailImg={toAbsoluteUrl('/media/illustrations/misc/upgrade-dark.svg')}
          />
          </div>
        <div>
          <TemplateCard
            btnText='Template 2'
            thumbnailImg={toAbsoluteUrl('/media/illustrations/misc/upgrade-dark.svg')}
          />
          </div>
        <div>
          <TemplateCard
            btnText='Template 3'
            thumbnailImg={toAbsoluteUrl('/media/illustrations/misc/upgrade-dark.svg')}
          />
          </div>
        <div>
          <TemplateCard
            btnText='Template 4'
            thumbnailImg={toAbsoluteUrl('/media/icons/duotune/arrows/arr075.svg')}
          />
          </div>
      </div>
    </>
  )
}
