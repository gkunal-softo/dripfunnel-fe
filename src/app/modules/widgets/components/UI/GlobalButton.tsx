import React, {useState} from 'react'
import {useIntl} from 'react-intl'
import {ButtonTypes} from '../../core/_constants'

export const GlobalButton = ({
  buttonText,
  buttonType,
  isLoading,
  isDisable,
  onButtonClick,
}: {
  buttonText: string
  buttonType: string
  isLoading?: boolean
  isDisable?: boolean
  onButtonClick: () => void
}) => {
  const {formatMessage} = useIntl()
  const [isHovered, setIsHovered] = useState(false)
  return (
    <>
      <button
        type='button'
        disabled={isDisable || isLoading}
        onClick={onButtonClick}
        className={`${isLoading && 'opacity-50'} ${
          buttonType !== ButtonTypes.SECONDARY && 'border-0'
        } d-flex align-items-center justify-content-center custom-button-property`}
        style={{
          backgroundColor:
            buttonType === ButtonTypes.PRIMARY
              ? isHovered
                ? 'var(--orange-hover-color)'
                : isDisable
                ? 'var(--orange-disable-color)'
                : 'var(--orange-color)'
              : 'var(--plain-white)',
          border: buttonType === ButtonTypes.SECONDARY ? '1px solid var(--orange-color)' : '',
        }}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
      >
        {isLoading ? (
          <span
            className={`indicator-label font-size-13 p-0 opacity-50`}
            style={{
              color:
                buttonType === ButtonTypes.PRIMARY
                  ? 'var(--plain-white)'
                  : buttonType === ButtonTypes.SECONDARY
                  ? isHovered
                    ? 'var(--orange-hover-color)'
                    : isDisable
                    ? 'var(--orange-disable-color)'
                    : 'var(--orange-color)'
                  : isHovered
                  ? 'var(--blue-hover-color)'
                  : isDisable
                  ? 'var(--blue-disable-color)'
                  : 'var(--blue-color)',
            }}
          >
            {formatMessage({id: 'Please wait...'})}
            <span className='spinner-border spinner-border-sm align-middle ms-2'></span>
          </span>
        ) : (
          <span
            className={`indicator-label font-size-14 text-nowrap`}
            style={{
              color:
                buttonType === ButtonTypes.PRIMARY
                  ? 'var(--plain-white)'
                  : buttonType === ButtonTypes.SECONDARY
                  ? isHovered
                    ? 'var(--orange-hover-color)'
                    : isDisable
                    ? 'var(--orange-disable-color)'
                    : 'var(--orange-color)'
                  : isHovered
                  ? 'var(--blue-hover-color)'
                  : isDisable
                  ? 'var(--blue-disable-color)'
                  : 'var(--blue-color)',
            }}
          >
            {buttonText}
          </span>
        )}
      </button>
    </>
  )
}
