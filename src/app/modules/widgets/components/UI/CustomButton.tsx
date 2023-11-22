import React, {useState} from 'react'
import {useIntl} from 'react-intl'
import {ChangePasswordModal} from '../../../auth/components/ChangePasswordModal'

export const CustomButton = ({
  isSubmitting,
  isValid,
  isAcceptTerms,
  buttonText,
  loading,
  isAcceptTermsPresent,
  width,
  margin,
  buttonColor,
  show,
  handleClose,
  isModal,
  imgName,
  isSkipButton,
  widthLoading,
  height,
  marginButtom,
  onSubmit,
  onSkip,
  isdisable,
}: {
  isSubmitting?: boolean
  isValid?: boolean
  isAcceptTerms?: boolean
  buttonText: string
  loading?: boolean
  isAcceptTermsPresent?: boolean
  width?: number
  margin?: string
  buttonColor?: string
  show?: boolean
  handleClose?: () => void
  isModal?: boolean
  imgName?: string
  isSkipButton?: boolean
  widthLoading?: number
  height?: number
  marginButtom?: string
  onSubmit?: (formik: any) => void
  onSkip?: () => void
  isdisable?: boolean
}) => {
  const {formatMessage} = useIntl()
  const [showModal, setShowModal] = useState(false)

  return (
    <div
      className={`d-grid ${marginButtom ? marginButtom : 'mb-10'} ${margin ? margin : ''} ${
        width ? `w-${width}` : ''
      }`}
    >
      {isModal ? (
        <button
          type='button'
          onClick={() => setShowModal(true)}
          className={`btn ${
            buttonColor ? buttonColor : 'btn_bg_color text-white'
          } custom-button-property ${height ? `h-md-${height}px` : ''} `}
        >
          <span className='indicator-label'>{buttonText}</span>
        </button>
      ) : isSkipButton ? (
        <button
          type='button'
          onClick={async () => {
            if (onSkip) {
              await onSkip()
            }
          }}
          className={`btn ${
            buttonColor ? buttonColor : 'btn_bg_color text-white'
          } custom-button-property ${height ? `h-md-${height}px` : ''}`}
        >
          <span className='indicator-label'>{buttonText}</span>
        </button>
      ) : (
        <button
          type='submit'
          onClick={onSubmit}
          className={`btn ${margin} ${
            buttonColor ? buttonColor : 'text-white'
          } custom-button-property d-flex align-items-center justify-content-center ${
            height ? `h-${height}px` : ''
          }  ${
            isSubmitting || !isValid || (!isAcceptTerms && isAcceptTermsPresent) || isdisable
              ? 'btn-disable-color'
              : 'btn_bg_color'
          }`}
          disabled={
            isSubmitting || !isValid || (!isAcceptTerms && isAcceptTermsPresent) || isdisable
          }
        >
          {loading ? (
            <span className='indicator-label font-size-14 p-0'>
              {formatMessage({id: 'Please wait...'})}
              <span className='spinner-border spinner-border-sm align-middle ms-2'></span>
            </span>
          ) : (
            <span className='indicator-label font-size-14'>{buttonText}</span>
          )}
        </button>
      )}

      <ChangePasswordModal
        show={showModal}
        handleClose={() => setShowModal(false)}
        setShowModal={setShowModal}
      />
    </div>
  )
}
