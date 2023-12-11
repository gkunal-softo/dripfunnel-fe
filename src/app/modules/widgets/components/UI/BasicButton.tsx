import {useIntl} from 'react-intl'
import {useState} from 'react'
import {toAbsoluteUrl} from '../../../../../_metronic/helpers'
export const BasicButton = ({
  buttonText,
  height,
  loading,
  inverted,
  onClick,
  disabled,
  color,
  hoverColor,
  border,
  textColor,
  minWidth,
  padding,
  width,
  id,
  customClass,
  investorCard,
  hidden,
  darkTheme,
  btnColor,
  img,
  type,
}: {
  buttonText?: string
  height?: string
  loading?: boolean
  inverted?: boolean
  onClick?: () => void
  disabled?: boolean
  color?: string
  hoverColor?: string
  border?: string
  textColor?: string
  minWidth?: number
  padding?: string
  width?: string
  id?: string
  customClass?: string
  investorCard?: boolean
  hidden?: boolean
  darkTheme?: boolean
  btnColor?: string
  img?: string
  type?: string
}) => {
  const {formatMessage} = useIntl()
  const [isHovered, setIsHovered] = useState(false)
  return (
    <button
      id={id ? id : ''}
      type={type ? 'submit' : 'button'}
      className={`h-${height} ${loading ? 'opacity-50' : ''}  ${hidden ? 'd-none' : ''}
      ${investorCard ? '' : `min-w-${minWidth ? `${minWidth}px` : '150px'} `}
      btn d-flex align-items-center justify-content-center custom-button-property ${btnColor} ${customClass} w-${width} ${
        darkTheme && 'basicDark'
      }`}
      style={{
        backgroundColor: isHovered ? hoverColor || color : color,
        border,
        padding,
        height: height,
      }}
      onClick={onClick}
      disabled={loading || disabled}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {!loading && (
        <span
          className={`indicator-label font-size-14 text-nowrap`}
          style={{
            color: textColor,
          }}
        >
          {img && (
            <img src={toAbsoluteUrl(img)} alt='logo' width='24' height='19' className='me-3' />
          )}
          {buttonText}
        </span>
      )}
      {loading && (
        <span
          className={`indicator-label font-size-13 p-0 opacity-50`}
          style={{
            color: textColor,
          }}
        >
          {formatMessage({id: 'Please wait...'})}
          <span className='spinner-border spinner-border-sm align-middle ms-2'></span>
        </span>
      )}
    </button>
  )
}
