import {useIntl} from 'react-intl'
import '../styles/index.scss'
import {ToolTipUI} from '../../widgets/components/UI/ToolTipUI'
import {EmailPreferencesInput} from '../core/_constants'
import {EmailPreferencesInputType, EmailPreferencesOutputType} from '../core/_models'
import {Dispatch, SetStateAction, useState} from 'react'
import {createEmailPreferences, getEmailPreferences} from '../core/_requests'
import {useAuth} from '../../auth'
import {toast} from 'react-toastify'
import {Spinner} from '../../widgets/components/General/Spinner'
import {BasicButton} from '../../widgets/components/UI/BasicButton'

export const NotificationPreferences = ({
  key,
  getPreferences,
  getPreferencesApiLoading,
  setGetPreferences,
}: {
  key: number
  getPreferences: any
  getPreferencesApiLoading: boolean
  setGetPreferences: Dispatch<SetStateAction<EmailPreferencesOutputType[]>>
}) => {
  const [loading, setLoading] = useState(false)
  const {companyId} = useAuth()

  const handleToogle = (id: number, checked: boolean) => {
    getPreferences.map((preference: EmailPreferencesOutputType) => {
      if (preference.id === id) {
        return (preference.value = checked)
      }
      return null
    })
  }

  const handleSumbit = async () => {
    try {
      setLoading(true)
      if (companyId) {
        const {
          data: {success, errors},
        } = await createEmailPreferences(JSON.stringify(getPreferences), companyId)
        if (success) {
          const {
            data: {
              data: {preference},
              success,
            },
          } = await getEmailPreferences(companyId)
          if (success) {
            setGetPreferences(JSON.parse(preference))
          }
          setLoading(false)
          toast.success(formatMessage({id: 'Preferences updated successfully'}))
        } else {
          setLoading(false)
          errors.forEach((error: string) => {
            toast.error(formatMessage({id: error}))
          })
        }
      }
    } catch (err) {
      setLoading(false)
      console.log(err)
    }
  }

  const {formatMessage} = useIntl()
  interface TooltipObj {
    [key: number]: string
  }
  const tooltipObj: TooltipObj = {
    1: 'GLOBAL.TOOLTIP.NOTIFICATIONS.NewInvestorUpdateIsCreated',
    2: 'GLOBAL.TOOLTIP.NOTIFICATIONS.PitchDeckUploaded',
    3: 'GLOBAL.TOOLTIP.NOTIFICATIONS.SomeoneViewedYourPitchDeck',
    4: 'GLOBAL.TOOLTIP.NOTIFICATIONS.SomeoneViewedYourInvestorUpdate',
    5: 'GLOBAL.TOOLTIP.NOTIFICATIONS.UpcommingScheduledActivity',
    6: 'GLOBAL.TOOLTIP.NOTIFICATIONS.NewTeamMemberAddedToTheCompany',
    7: 'GLOBAL.TOOLTIP.NOTIFICATIONS.NewInvestorCommitment',
    8: 'GLOBAL.TOOLTIP.NOTIFICATIONS.EmailNotification',
    9: 'GLOBAL.TOOLTIP.NOTIFICATIONS.SomeoneViewedYourDataRoom',
    10: 'GLOBAL.TOOLTIP.NOTIFICATIONS.InvestorMarkedAsConfirmed',
    11: 'GLOBAL.TOOLTIP.NOTIFICATIONS.InvestorMarkedAsRejected',
  }

  return (
    <>
      {getPreferencesApiLoading ? <Spinner /> : null}
      <div className=' mx-1 ps-4 ps-md-8 pt-8 company-container mt-0'>
        <div className='fs-6 fw-semibold pb-5'>
          {formatMessage({id: 'Notification Preferences'})}
        </div>

        {EmailPreferencesInput.map(
          ({id, title, subtitle}: EmailPreferencesInputType, index: number) => (
            <div className='border-bottom ' key={id}>
              <form className='form-check form-check-custom form-check-solid form-check-primary form-switch pb-3 pt-3'>
                <input
                  className='form-check-input'
                  type='checkbox'
                  id={id.toString()}
                  name='model.app.sidebar.default.minimize.desktop.hoverable'
                  defaultChecked={getPreferences && getPreferences[index]?.value}
                  onChange={(e) => {
                    handleToogle(id, e.target.checked)
                  }}
                />
                <div className='d-flex flex-column justify-content-end mt-2'>
                  <div className='d-flex'>
                    <div>
                      <label
                        className='form-check-label fw-semibold font-size-13 title-notification'
                        htmlFor={id.toString()}
                        data-bs-toggle='tooltip'
                        data-kt-initialized='1'
                      >
                        {title}
                      </label>
                    </div>
                    <div>{<ToolTipUI tooltipText={formatMessage({id: tooltipObj[id]})} />}</div>
                  </div>
                  <label
                    className='form-check-label text-clr58 fw-normal fs-7'
                    htmlFor={id.toString()}
                    data-bs-toggle='tooltip'
                    data-kt-initialized='1'
                  >
                    {subtitle}
                  </label>
                </div>
              </form>
            </div>
          )
        )}
        <div className='d-flex justify-content-end button-margin pb-md-8 me-md-8 me-10'>
          <BasicButton
            buttonText={formatMessage({id: 'Save Changes'})}
            onClick={handleSumbit}
            disabled={loading}
            loading={loading}
            height='44px'
            border='1px solid #4776E6'
            color='#4776E6'
            textColor='white'
            padding='12px 24px'
          />
        </div>
      </div>
    </>
  )
}
