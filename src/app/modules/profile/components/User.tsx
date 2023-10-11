import React, {Dispatch, SetStateAction, useEffect, useState} from 'react'
import '../styles/index.scss'
import {toAbsoluteUrl} from '../../../../_metronic/helpers/AssetHelpers'
import TextInput from '../../widgets/components/Input/TextInput'
import {Form, Formik} from 'formik'
import * as Yup from 'yup'
import {useIntl} from 'react-intl'
import {SelectInput} from '../../widgets/components/Input/SelectInput'
import {CustomButton} from '../../widgets/components/UI/CustomButton'
import {profileData, updateProfileInfo} from '../core/_requests'
import {FileUpload} from '../../widgets/components/FileUpload'
import {userInitialValues} from '../core/_constants'
import {useAuth} from '../../auth'
import {ChangePasswordModal} from '../../auth/components/ChangePasswordModal'
import {forgotPassword} from '../../auth/core/_requests'
import {DisplayImage} from '../../widgets/components/General/DisplayImage'
import {toast} from 'react-toastify'
import {Spinner} from '../../widgets/components/General/Spinner'
import {BasicButton} from '../../widgets/components/UI/BasicButton'

export function User({
  key,
  setImgName,
  imgName,
  getApiLoading,
  countryOptions,
  linkedinEmail,
}: {
  key: number
  setImgName: Dispatch<SetStateAction<string | undefined>>
  imgName: string | undefined
  getApiLoading: boolean
  countryOptions: any
  linkedinEmail: string
}) {
  const {formatMessage} = useIntl()

  const [modelStatus, setModelStatus] = useState<boolean>(false)
  const {currentUser, setCurrentUser} = useAuth()
  const [showModal, setShowModal] = useState(false)
  const [loading, setLoading] = useState(false)
  const [changePasswordLoading, setChangePasswordLoading] = useState(false)
  const [, setHasErrors] = useState<boolean | undefined>()

  const userSchema = Yup.object().shape({
    firstName: Yup.string()
      .min(3, formatMessage({id: 'Minimum 3 characters'}))
      .max(50, formatMessage({id: 'Maximum 50 characters'}))
      .required(formatMessage({id: 'First name is required'})),
    lastName: Yup.string()
      .max(50, formatMessage({id: 'Maximum 50 characters'}))
      .required(formatMessage({id: 'Last name is required'}))
      .nullable(),
    email: Yup.string()
      .email(formatMessage({id: 'Invalid email format'}))
      .max(50, formatMessage({id: 'Maximum 50 characters'}))
      .required(formatMessage({id: 'Email is required'})),
    contact: Yup.string()
      .min(6, formatMessage({id: 'Minimum 6 digits'}))
      .max(10, formatMessage({id: 'Maximum 10 digits'}))
      .nullable(),
    country: Yup.string()
      .required(formatMessage({id: 'Country is required'}))
      .nullable(),
  })

  const onSubmit = async (values: any) => {
    try {
      setLoading(true)
      let {
        data: {success, errors},
      } = await updateProfileInfo({...values, countryId: parseInt(values.country)})

      if (success) {
        const {
          data: {success, data, errors},
        } = await profileData()
        if (success) {
          setCurrentUser({
            ...currentUser,
            firstName: data.firstName,
            profileImg: data.profileImage,
          })
          setImgName(data.profileImage)
          userInitialValues.firstName = data.firstName
          userInitialValues.lastName = data.lastName
          userInitialValues.email = data.email
          userInitialValues.contact = data.contact!
          userInitialValues.country = data.countryId!
          userInitialValues.profileImageId = data.profileImageId!
        } else if (errors) {
          errors.forEach((error: string) => {
            toast.error(formatMessage({id: error}))
          })
        }

        setLoading(false)
        toast.success(formatMessage({id: 'Profile updated successfully'}))
      } else if (errors) {
        setLoading(false)
        errors.forEach((error: string) => {
          toast.error(formatMessage({id: error}))
        })
      }
    } catch (err) {
      setLoading(false)
      console.log(err)
    }
  }

  const getForgotedPassword = async () => {
    if (currentUser?.email) {
      try {
        setChangePasswordLoading(true)
        const {
          data: {success},
        } = await forgotPassword(currentUser?.email)
        if (success) {
          setShowModal(true)
          setHasErrors(false)
        } else {
          setHasErrors(true)
        }
      } catch (error) {
        console.log(error)
      } finally {
        setChangePasswordLoading(false)
      }
    }
  }

  const handleOpen = () => {
    setModelStatus(true)
  }
  const handleClose = () => {
    setModelStatus(false)
  }

  return (
    <>
      {getApiLoading ? <Spinner /> : null}
      <div className='g-5 g-xxl-8 settings-container'>
        <div className='col-xl-12 d-md-flex mt-0 px-2'>
          {/* file upload  */}
          <div className='pt-1'>
            <div
              className={`card position-relative d-flex justify-content-center`}
              onClick={handleOpen}
            >
              <DisplayImage imgName={imgName} width='100%' fit='contain' alt='profile' />
            </div>
          </div>

          <div className='mt-md-8 ms-md-16 w-100'>
            <Formik
              initialValues={userInitialValues}
              validationSchema={userSchema}
              onSubmit={onSubmit}
            >
              {(formik) => {
                return (
                  <Form>
                    <div className='d-md-flex col-md-12 flex-wrap'>
                      <TextInput
                        fieldType={'text'}
                        label={formatMessage({id: 'First Name'})}
                        fieldName={'firstName'}
                        formik={formik}
                        placeholder=''
                        margin='me-6'
                        toolTipText={formatMessage({id: 'GLOBAL.TOOLTIP.USER.FIRST_NAME'})}
                        width={5}
                        isStarRequired={true}
                      />
                      <TextInput
                        fieldType={'text'}
                        label={formatMessage({id: 'Last Name'})}
                        fieldName={'lastName'}
                        formik={formik}
                        placeholder=''
                        margin='me-4'
                        toolTipText={formatMessage({id: 'GLOBAL.TOOLTIP.USER.LAST_NAME'})}
                        width={5}
                        isStarRequired={true}
                      />
                      <TextInput
                        fieldType={'email'}
                        fieldName={'email'}
                        formik={formik}
                        placeholder={''}
                        label={formatMessage({id: 'Email Address'})}
                        toolTipText={formatMessage({id: 'GLOBAL.TOOLTIP.USER.EMAIL'})}
                        width={5}
                        isStarRequired={true}
                      />
                      <TextInput
                        fieldType={'number'}
                        fieldName={'contact'}
                        formik={formik}
                        placeholder={''}
                        margin='me-6'
                        label={formatMessage({id: 'Contact Number'})}
                        toolTipText={formatMessage({id: 'GLOBAL.TOOLTIP.USER.CONTACT_NUMBER'})}
                        width={5}
                        isStarRequired={false}
                      />
                      <SelectInput
                        label={formatMessage({id: 'User’s Country'})}
                        fieldName={'country'}
                        placeholder={formatMessage({id: 'Select the Country'})}
                        formik={formik}
                        toolTipText={formatMessage({id: 'GLOBAL.TOOLTIP.USER.COUNTRY'})}
                        options={countryOptions}
                        width={5}
                        margin={'me-6'}
                      />
                    </div>
                    <div className='info-card linkedin d-flex flex-column col-12 mb-10'>
                      <div className='d-flex'>
                        <img
                          src={toAbsoluteUrl('/media/svg/social-logos/linkedin.svg')}
                          height='25px'
                          width='25px'
                          alt='img_icon'
                          className='rounded-1'
                        />
                        <h3 className='ms-3 text-black'>
                          {formatMessage({id: 'LinkedIn credentials'})}
                        </h3>
                      </div>
                      <div className='font-size-14 text-muted fw-semibold my-3'>
                        {formatMessage({
                          id: `Your LinkedIn credentials are fully encrypted and required to perform
                        automated actions in a background. We do not have direct access and control
                        over your LinkedIn account.`,
                        })}
                      </div>
                      <div className='d-flex mt-3 text-black'>
                        <div className='col-6'>
                          {formatMessage({id: 'Your current Linkedin account'})}
                        </div>
                        <div className='d-flex align-items-center col-5'>
                          <div className='me-2'>{linkedinEmail}</div>
                          <img
                            src={toAbsoluteUrl('/media/svg/social-logos/linkedin.svg')}
                            height='18px'
                            width='18px'
                            alt='img_icon'
                            className='rounded-1'
                          />
                        </div>
                      </div>
                    </div>
                    <div className='d-md-flex justify-content-end button-margin me-10'>
                      <div className='d-grid mb-10 me-3 '>
                        <BasicButton
                          buttonText={formatMessage({id: 'Change password'})}
                          onClick={getForgotedPassword}
                          disabled={changePasswordLoading}
                          loading={changePasswordLoading}
                          height='44px'
                          border='1px solid #4776E6'
                          color='white'
                          textColor='#4776E6'
                          padding='12px 24px'
                        />
                      </div>
                      <CustomButton
                        isSubmitting={formik.isSubmitting}
                        isValid={formik.isValid}
                        buttonText={formatMessage({id: 'Save Changes'})}
                        loading={loading}
                        width={2}
                        widthLoading={2}
                        margin={'me-3'}
                        height={44}
                      />
                    </div>
                  </Form>
                )
              }}
            </Formik>
          </div>
        </div>
        <ChangePasswordModal
          show={showModal}
          handleClose={() => setShowModal(false)}
          setShowModal={setShowModal}
        />
      </div>
    </>
  )
}
