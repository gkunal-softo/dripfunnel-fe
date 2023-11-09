import React, {useState, useEffect} from 'react'
import '../../styles/_campaign.scss'
import {useIntl} from 'react-intl'
import Tabs, {Tab} from 'react-best-tabs'
import {FileUpload} from '../../../widgets/components/FileUpload'
import {ToolTipUI} from '../../../widgets/components/UI/ToolTipUI'
import {BasicButton} from '../../../widgets/components/UI/BasicButton'
import TextInput from '../../../widgets/components/Input/TextInput'
import TextArea from '../../../widgets/components/Input/TextArea'

export const CampaignModalTab = ({
  formik,
  setFormKey,
}: {
  formik?: any
  setFormKey: (value: number) => void
}) => {
  const {formatMessage} = useIntl()
  // useStates
  const [key, setKey] = useState(1)
  const [modelStatus, setModelStatus] = useState<boolean>(false)

  const handleOpen = () => {
    setModelStatus(true)
  }
  const handleClose = () => {
    setModelStatus(false)
  }
  useEffect(() => {
    setFormKey(key)
  }, [key])
  return (
    <>
      <>
        <Tabs
          activeTab={1}
          className='font-size-13'
          ulClassName='text-muted  dark-border setting-tabs'
          activityClassName='bg-primary'
          onClick={(event, tab) => setKey(tab)}
        >
          {
            <Tab title={formatMessage({id: 'Linkedin Search URL'})} className={`mr-3 mt-2`}>
              <div>
                <div className='mt-4'>
                  <div className='mt-5'>
                    {formatMessage({id: 'Filter profiles in the '})}
                    <span className='text-add-search text-decoration-underline'>
                      <a href='https://www.linkedin.com/search' target='_blank'>
                        {formatMessage({id: 'Linkedin search'})}
                      </a>
                    </span>
                    &nbsp;{formatMessage({id: 'and paste the URL below '})}
                    <span className='text-danger'>{formatMessage({id: '*'})}</span>{' '}
                    <ToolTipUI
                      tooltipText={formatMessage({id: 'GLOBAL.TOOLTIP.ADD_LEADS.PROFILE_URL'})}
                    />
                  </div>
                  <TextInput
                    fieldType={'text'}
                    fieldName={'linkedInURL'}
                    formik={formik}
                    placeholder={formatMessage({id: 'Linkedin search'})}
                    toolTipText={formatMessage({id: 'GLOBAL.TOOLTIP.ADD_LEADS.PROFILE_URL'})}
                    isStarRequired={false}
                    isTooltipNotRequired={true}
                    isMargin={'mb-0'}
                  />
                </div>
              </div>
            </Tab>
          }
          <Tab title={formatMessage({id: 'Paste profile URLs'})} className={`mr-3 mt-2`}>
            <div className='mt-4'>
              <div>
                <div className='mt-5'>
                  {formatMessage({id: 'Insert the LinkedIn profile URLs'})}
                  <span className='text-danger'>{formatMessage({id: '*'})}</span>
                  <ToolTipUI
                    tooltipText={formatMessage({id: 'GLOBAL.TOOLTIP.ADD_LEADS.PASTE_PROFILE_URL'})}
                  />
                </div>
                <TextArea
                  fieldName={'profileURLs'}
                  formik={formik}
                  placeholder={'Leads Profile URLs'}
                  margin={'m-0 mt-2'}
                />
              </div>
            </div>
          </Tab>

          <Tab title={formatMessage({id: 'Upload CSV file'})} className='mr-3 mt-2'>
            <div className='mt-4'>
              <div>
                <div className='mt-5'>
                  {formatMessage({id: 'Enter name of the file'})}
                  <span className='text-danger'>{formatMessage({id: '*'})}</span>
                  <ToolTipUI
                    tooltipText={formatMessage({id: 'GLOBAL.TOOLTIP.ADD_LEADS.UPLOAD_CSV_FILE'})}
                  />
                </div>
                <input
                  type='text'
                  className='custom-url-box mt-3 ps-6 py-6'
                  placeholder='Enter file name'
                  required
                />
                <div className='d-flex flex-column align-items-end mt-8' onClick={handleOpen}>
                  {' '}
                  <BasicButton
                    height='40px'
                    border='1px solid var(--orange-color)'
                    color='#fff'
                    textColor='var(--orange-color)'
                    padding='12px 16px'
                    buttonText='Upload CSV'
                    minWidth={56}
                  />
                </div>
                <FileUpload
                  fileSize={2097152}
                  maxFileNumber={1}
                  allowType={[
                    'image/*',
                    '.jpg',
                    '.jpeg',
                    '.png',
                    'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
                    'application/pdf',
                    'application/msword',
                    'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
                    'application/vnd.openxmlformats-officedocument.presentationml.presentation',
                    'application/vnd.ms-powerpoint',
                  ]}
                  metaData={{module: 'doc+img', isProtected: false}}
                  modalStatus={modelStatus}
                  handleClose={handleClose}
                  handleSuccess={(id: number, name: string) => {
                    console.log('success')
                  }}
                />
              </div>
            </div>
          </Tab>
        </Tabs>
      </>
    </>
  )
}
