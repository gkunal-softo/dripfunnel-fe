import {toAbsoluteUrl} from '../../../../../_metronic/helpers'
import {DateFieldProps} from '../../core/_models'
import {ToolTipUI} from '../UI/ToolTipUI'

const DateInput = ({
  fieldType,
  fieldName,
  lable,
  toolTipText,
  placeholder,
  formik,
}: DateFieldProps) => {
  return (
    <div className='container mt-4 p-0 mb-4'>
      <div className='pb-2'>
        <label className='text-dark text-capitalize font-size-13 form-label'>{lable}</label>
        <ToolTipUI tooltipText={'GLOBAL.TOOLTIP.DATEINPUT_UPDATE_TIMEFRAME'} />
      </div>
      <div className=''>
        <div className='date-container w-100'>
          <input id='date' type='date' className='form-control' />
          <i className='date-icon' aria-hidden='true'>
            <img
              src={toAbsoluteUrl('/media/icons/investor-updates/calender.svg')}
              alt=''
              height='32px'
              width='32px'
            />
          </i>
        </div>
      </div>
    </div>
  )
}

export default DateInput
