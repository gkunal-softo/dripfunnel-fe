import {FilterForLeads} from './FilterForLeads'
import '../../styles/_campaign.scss'
import {useIntl} from 'react-intl'
import {useTimeUnit} from '../../../../hooks/useTimeUnit'
import TextInput from '../../../widgets/components/Input/TextInput'
import {Form, Formik} from 'formik'
import {useParams} from 'react-router-dom'
import {useState} from 'react'
import {updateCampaignDetails} from '../../core/_requests'
import {toast} from 'react-toastify'
import {BasicButton} from '../../../widgets/components/UI/BasicButton'

export const CampaignSettings = ({
  campaignName,
  totalLeadsCount,
  setExcludeOtherCampaignLead,
  excludeOtherCampaignLead,
  setExcludeTeamCampaignLead,
  excludeTeamCampaignLead,
  workingHour,
  workflowName,
  isCampaignDetails,
  setName,
  name,
  isSetting,
  getCampaignData,
}: {
  campaignName: string | undefined
  totalLeadsCount: number | undefined
  setExcludeOtherCampaignLead: any
  excludeOtherCampaignLead: any
  setExcludeTeamCampaignLead: any
  excludeTeamCampaignLead: any
  workingHour: any
  workflowName: string | undefined
  isCampaignDetails: boolean | undefined
  setName: any
  name: string | undefined
  isSetting: boolean | undefined
  getCampaignData: () => Promise<void>
}) => {
  const {formatMessage} = useIntl()
  const {getTimeUnit} = useTimeUnit()
  const [isClicked, setIsClicked] = useState<boolean>(false)
  const {campaignId} = useParams()

  const updateCampaignData = async () => {
    try {
      if (campaignId) {
        const campaignValue = parseInt(campaignId, 10)
        const {
          data: {success, errors, data},
        } = await updateCampaignDetails(
          campaignValue,
          excludeOtherCampaignLead,
          excludeTeamCampaignLead,
          name
        )
        if (success) {
          getCampaignData()
          toast.success(formatMessage({id: 'Campaign details updated successfully'}))
        } else {
          errors.forEach((error: string) => {
            toast.error(formatMessage({id: error}))
          })
        }
      } else {
        toast.error(formatMessage({id: 'Campaign id not found'}))
      }
    } catch (error: any) {
      console.log(error)
    }
  }

  return (
    <>
      <div className='row p-8 m-0 setting-page campaigns-setting-table mb-8 pb-0'>
        <div className='col-md-6'>
          <table className=''>
            <tbody>
              <tr>
                <td>{formatMessage({id: 'Campaign name'})}</td>
                <td>-</td>
                {/* <td><input
                    type='text'
                    value={name}
                    defaultValue={name}
                    className='change-value-box'
                    onChange={(e) => {
                      setIsClicked(true)
                      setName(e.target.value)
                    }}
                  /></td> */}
                {/* <td>
                  {isCampaignDetails ? (
                    <>
                      <Formik initialValues={initialValues} onSubmit={}>
                        {(formik) => (
                          <Form>
                            {' '}
                            <TextInput
                              fieldType={'name'}
                              fieldName={'name'}
                              formik={formik}
                              placeholder={formatMessage({id: 'Campaign name'})}
                              toolTipText={formatMessage({
                                id: 'GLOBAL.TOOLTIP.FORGOT_PASSWORD.EMAIL',
                              })}
                              isStarRequired={true}
                            />
                          </Form>
                        )}
                      </Formik>
                    </>
                  ) : (
                    campaignName
                  )}
                </td> */}
              </tr>
              <tr>
                <td>{formatMessage({id: 'Total Leads'})}</td>
                <td>-</td>
                <td>{totalLeadsCount}</td>
              </tr>
              <tr>
                <td>{formatMessage({id: 'Start time'})}</td>
                <td>-</td>
                <td> {getTimeUnit(workingHour?.startTime)}</td>
              </tr>
              <tr>
                <td>{formatMessage({id: 'End time'})}</td>
                <td>-</td>
                <td> {getTimeUnit(workingHour?.endTime)}</td>
              </tr>
              <tr>
                <td>{formatMessage({id: 'Time Zone'})}</td>
                <td>-</td>
                <td>{workingHour?.timezone?.title}</td>
              </tr>
              <tr>
                <td>{formatMessage({id: 'Workflow'})}</td>
                <td>-</td>
                <td>{workflowName}</td>
              </tr>
            </tbody>
          </table>
        </div>
        <div className='col-md-6'>
          {/* <FilterForLeads
            setExcludeOtherCampaignLead={setExcludeOtherCampaignLead}
            excludeOtherCampaignLead={excludeOtherCampaignLead}
            setExcludeTeamCampaignLead={setExcludeTeamCampaignLead}
            excludeTeamCampaignLead={excludeTeamCampaignLead}
            setIsClicked={setIsClicked}
            isSetting={true}
          /> */}

          <div className='mt-0 fs-6 flex-row mb-md-4 mb-8 '>
            <div className='ms-8'>
              <div className=' fw-bold mb-1'>
                {formatMessage({id: 'Do not add a lead to the Campaign if:'})}
              </div>
              <div className='d-flex justify-content-start gap-5 mt-8'>
                <input
                  className='form-check-input col-form-label form-check-input custom-checkbox'
                  type='checkbox'
                  onChange={(e) => {
                    setExcludeOtherCampaignLead && setExcludeOtherCampaignLead(e.target.checked)
                    isSetting && setIsClicked(true)
                  }}
                  checked={excludeOtherCampaignLead}
                />{' '}
                <div>
                  <span className='fw-bold'>
                    {formatMessage({id: 'Same leads found in an other campaigns'})}
                  </span>
                  <span className='fw-normal'>{formatMessage({id: '(recommended)'})}</span>
                </div>
              </div>
              <div className='d-flex justify-content-start gap-5 mt-8'>
                <input
                  className='form-check-input col-form-label form-check-input custom-checkbox'
                  type='checkbox'
                  onChange={(e) => {
                    setExcludeTeamCampaignLead && setExcludeTeamCampaignLead(e.target.checked)
                    isSetting && setIsClicked(true)
                  }}
                  checked={excludeTeamCampaignLead}
                />
                <div>
                  <span className='fw-bold'>
                    {formatMessage({id: 'Same leads found in campaigns of your team members'})}
                  </span>
                  <span className='fw-normal'>{formatMessage({id: '(recommended)'})}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className='d-md-flex justify-content-end button-margin me-10 pb-10'>
        <div className='d-flex gap-6 justify-content-end w-100'>
          <BasicButton
            buttonText={formatMessage({id: 'Save Changes'})}
            onClick={updateCampaignData}
            height='40px'
            border='1px solid #ff8f55'
            color='#ff8f55'
            textColor='white'
            padding='12px 24px'
            disabled={!isClicked}
          />
        </div>
      </div>
    </>
  )
}
