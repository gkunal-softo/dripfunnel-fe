import React, { useState } from 'react'
import { ToolbarWrapper } from '../../../../../_metronic/layout/components/toolbar'
import '../../styles/_campaign.scss'
import {useIntl} from 'react-intl'
import { FileUpload } from '../../../widgets/components/FileUpload'

export const AddLeadsMethods = () => {
    const {formatMessage} = useIntl()
    // useStates 
    const[linkedinSearch,setLinkedinSearch]=useState<boolean>(true)
    const[profileUrl,setProfileUrl]=useState<boolean>(false)
    const[uploadCsv,setUploadCsv]=useState<boolean>(false)
    const [modelStatus, setModelStatus] = useState<boolean>(false)

    const handleOpen = () => {
        setModelStatus(true)
      }
      const handleClose = () => {
        setModelStatus(false)
      }
  return (
   <>
   <ToolbarWrapper setLinkedinSearch={setLinkedinSearch} setProfileUrl={setProfileUrl} setUploadCsv={setUploadCsv} linkedinSearch={linkedinSearch} profileUrl={profileUrl} uploadCsv={uploadCsv}/>
   {linkedinSearch&&<div>
    <div className='mt-5'>{formatMessage({id: 'Filter profiles in the '})}<span className='text-add-search'>{formatMessage({id: 'Linkedin search'})}</span>{formatMessage({id: ' and paste the URL below '})}<span className='text-danger'>{formatMessage({id: '*'})}</span> </div>
    <input
              type='text'
              className='custom-url-box'
              placeholder='Enter search url...'
            required
            />
   </div>}
   {profileUrl&&<div>
    <div className='mt-5'>{formatMessage({id: 'Insert the LinkedIn profile URLs into this field'})}<span className='text-danger'>{formatMessage({id: '*'})}</span></div>
            <textarea required className='custom-profileUrl-box' id="w3review" name="w3review" placeholder='Enter profile URLs...'></textarea>
   </div>}
   {uploadCsv&&<div>
    <input
              type='text'
              className='custom-url-box'
              placeholder='Enter file name...'
              required
            />
           <div className='d-flex flex-column align-items-center' onClick={handleOpen}> <button className='btn custom-btn-upload-csv'>{formatMessage({id: 'Upload CSV'})}</button>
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
   </div>}
   </>
  )
}
