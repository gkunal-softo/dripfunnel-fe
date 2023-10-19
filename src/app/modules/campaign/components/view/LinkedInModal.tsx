import {Modal} from 'react-bootstrap'
import {BasicButton} from '../../../widgets/components/UI/BasicButton'
import {ToolTipUI} from '../../../widgets/components/UI/ToolTipUI'
import '../../styles/_campaign.scss'
import {useIntl} from 'react-intl'
import React, {useEffect, useState} from 'react'
import {connectLinkedin, getPlans} from '../../../onboarding/core/_requests'
import {useNavigate} from 'react-router'
import {useAuth} from '../../../auth'
import useGetBillingData from '../../../../hooks/useGetBillingData'
import {updateBillingAccess} from '../../../profile/core/_requests'
import {toast} from 'react-toastify'
import TextInput from '../../../widgets/components/Input/TextInput'
import {Form, Formik} from 'formik'
import * as Yup from 'yup'
import {CustomButton} from '../../../widgets/components/UI/CustomButton'

export const LinkedInModal = ({
  openLinkedInModal,
  setOpenLinkedInModal,
}: {
  openLinkedInModal: boolean
  setOpenLinkedInModal: (value: boolean) => void
}) => {
  const {formatMessage} = useIntl()
  const [loading, setLoading] = useState(false)
  const navigate = useNavigate()
  const initialValues = {
    linkedinEmail: '',
    linkedinPassword: '',
  }
  const linkedinSchema = Yup.object().shape({
    linkedinEmail: Yup.string()
      .max(50, formatMessage({id: 'Maximum 50 characters'}))
      .required(formatMessage({id: 'Linkedin User is required'})),
    linkedinPassword: Yup.string()
      .min(6, formatMessage({id: 'Minimum 6 characters'}))
      .max(50, formatMessage({id: 'Maximum 50 characters'}))
      .required(formatMessage({id: 'Linkedin Password is required'})),
  })
  const linkedinConnect = async (values: any) => {
    try {
      setLoading(true)
      const {
        data: {data, success, errors},
      } = await connectLinkedin(values.linkedinEmail, values.linkedinPassword)
      if (success) {
        setOpenLinkedInModal(false)
      } else {
        errors.forEach((error: string) => {
          toast.error(formatMessage({id: error}))
        })
      }
    } catch (err) {
      setOpenLinkedInModal(false)
      setLoading(false)
      console.log(err)
    }
  }
  return (
    <>
      <Modal
        show={openLinkedInModal}
        onHide={() => setOpenLinkedInModal(false)}
        aria-labelledby='contained-modal-title-vcenter'
        centered
      >
        <Modal.Body>
          <div className='d-flex flex-center '>
            <div className='font-size-20 text-center'>
              <span className='fw-bold'>{formatMessage({id: 'Enter your Linkedin'})}</span>
              <br />
              <span>{formatMessage({id: ' Login and Password'})}</span>
            </div>
          </div>
          <div className='col-12 mt-10'>
            <div className='font-size-14 mb-24px'>
              <span className='fw-bold'>
                {formatMessage({id: 'Your Linkedin credentials are fully encrypted'})}
              </span>
              {formatMessage({
                id: ' and required to perform automated actions in background.',
              })}
              <span className='fw-bold'>
                {formatMessage({
                  id: ' We do not have direct access and control over your Linkedin',
                })}
              </span>
              {formatMessage({
                id: ' account and you can deactivate this connection in your settings anytime',
              })}
            </div>
            <Formik
              initialValues={initialValues}
              validationSchema={linkedinSchema}
              onSubmit={linkedinConnect}
              validateOnMount
            >
              {(formik) => {
                return (
                  <Form>
                    <TextInput
                      fieldType={'text'}
                      fieldName={'linkedinEmail'}
                      formik={formik}
                      placeholder={formatMessage({id: 'Linkedin User'})}
                      label={formatMessage({id: 'Linkedin User'})}
                      toolTipText={formatMessage({id: 'GLOBAL.TOOLTIP.LINKEDIN.EMAIL'})}
                      isStarRequired={true}
                    />
                    <TextInput
                      fieldType={'text'}
                      fieldName={'linkedinPassword'}
                      formik={formik}
                      isPassword={true}
                      placeholder={formatMessage({id: 'Linkedin Password'})}
                      label={formatMessage({id: 'Linkedin Password'})}
                      toolTipText={formatMessage({
                        id: 'GLOBAL.TOOLTIP.LINKEDIN.PASSWORD',
                      })}
                      isStarRequired={true}
                    />
                    <div className='d-flex justify-content-end'>
                      <CustomButton
                        isSubmitting={formik.isSubmitting}
                        isValid={formik.isValid}
                        buttonText={formatMessage({id: 'Continue'})}
                        loading={loading}
                        height={48}
                        marginButtom={'m-0'}
                      />
                    </div>
                  </Form>
                )
              }}
            </Formik>
          </div>
        </Modal.Body>
      </Modal>
    </>
  )
}

// import React, {useEffect, useState} from 'react'
// import {useIntl} from 'react-intl'
// import {BasicButton} from '../../widgets/components/UI/BasicButton'
// import Accordion from 'react-bootstrap/Accordion'
// import {connectLinkedin, getPlans} from '../core/_requests'
// import {useNavigate} from 'react-router'
// import {useAuth} from '../../auth'
// import plant from '../../../../_metronic/assets/images/svg/onboarding/plant.svg'
// import useGetBillingData from '../../../hooks/useGetBillingData'
// import {updateBillingAccess} from '../../profile/core/_requests'
// import {toast} from 'react-toastify'
// import TextInput from '../../widgets/components/Input/TextInput'
// import {Form, Formik} from 'formik'
// import * as Yup from 'yup'
// import {CustomButton} from '../../widgets/components/UI/CustomButton'
// import {Spinner} from '../../widgets/components/General/Spinner'
// import {getLocation} from '../../auth/core/_requests'
// import {toAbsoluteUrl} from '../../../../_metronic/helpers/AssetHelpers'

// export const OnboardingPage = () => {
//   const {formatMessage} = useIntl()
//   const [currencyCode, setCurrencyCode] = useState('')
//   const {getBillingDetailsAPI} = useGetBillingData()
//   const [getApiLoading, setApiLoading] = useState(true)
//   const {
//     setShowBillingModal,
//     setBillingData,
//     setNewTeam,
//     selectedPlan,
//     setUserToken,
//     saveAuth,
//     setSelectedPlan,
//   } = useAuth()
//   const [loading, setLoading] = useState(false)
//   const navigate = useNavigate()
//   const initialValues = {
//     linkedinEmail: '',
//     linkedinPassword: '',
//   }
//   const linkedinSchema = Yup.object().shape({
//     linkedinEmail: Yup.string()
//       .max(50, formatMessage({id: 'Maximum 50 characters'}))
//       .required(formatMessage({id: 'Linkedin User is required'})),
//     linkedinPassword: Yup.string()
//       .min(6, formatMessage({id: 'Minimum 6 characters'}))
//       .max(50, formatMessage({id: 'Maximum 50 characters'}))
//       .required(formatMessage({id: 'Linkedin Password is required'})),
//   })
//   const onUpgradePlan = async (planId: string) => {
//     try {
//       const planName = planId.split('-')[0]
//       const {
//         data: {success, errors},
//       } = await updateBillingAccess(planName, planId)
//       if (success) {
//         setLoading(false)
//         const result: any = await getBillingDetailsAPI!()
//         if (result) {
//           const tokenObj = {
//             token: result.token,
//           }
//           await saveAuth(tokenObj)
//           setUserToken(result.token)
//           setBillingData(result.billingDetails)
//           toast.success(formatMessage({id: 'Successfully Onboarded'}))
//           navigate('/campaigns')
//         }
//       } else {
//         errors.forEach((error: string) => {
//           toast.error(formatMessage({id: error}))
//         })
//         setLoading(false)
//       }
//     } catch (err) {
//       console.log(err)
//       setLoading(false)
//     } finally {
//       setLoading(false)
//     }
//   }

//   const getAllPlans = async () => {
//     try {
//       setApiLoading(true)
//       const {
//         data: {data, success, errors},
//       } = await getPlans(currencyCode)
//       if (success) {
//         setApiLoading(false)
//         const defaultPlan = data.filter((plan: any) => {
//           if (currencyCode === 'INR') {
//             return plan.id === 'Professional-INR-Yearly'
//           } else if (currencyCode === 'USD') {
//             return plan.id === 'Professional-USD-Yearly'
//           }
//         })
//         setSelectedPlan(defaultPlan)
//       }
//     } catch (err) {
//       setApiLoading(false)
//       console.log(err)
//     }
//   }

//   const linkedinConnect = async (values: any) => {
//     try {
//       setLoading(true)
//       const {
//         data: {data, success, errors},
//       } = await connectLinkedin(values.linkedinEmail, values.linkedinPassword)
//       if (success) {
//         await onUpgradePlan(selectedPlan[0]?.id)
//       } else {
//         errors.forEach((error: string) => {
//           toast.error(formatMessage({id: error}))
//         })
//       }
//     } catch (err) {
//       console.log(err)
//     }
//   }
//   const [windowSize, setWindowSize] = useState({width: window.innerWidth})
//   useEffect(() => {
//     const handleResize = () => {
//       setWindowSize({width: window.innerWidth})
//     }
//     window.addEventListener('resize', handleResize)
//     return () => {
//       window.removeEventListener('resize', handleResize)
//     }
//   }, [])
//   useEffect(() => {
//     if (currencyCode) {
//       getAllPlans()
//     }
//   }, [currencyCode])

//   useEffect(() => {
//     const getTimeZone = async () => {
//       try {
//         const {
//           data: {
//             data: {country: country_name},
//           },
//         } = await getLocation()
//         if (country_name === 'India') {
//           setCurrencyCode('INR')
//         } else {
//           setCurrencyCode('USD')
//         }
//       } catch (err) {
//         console.log(err)
//       }
//     }
//     getTimeZone()
//   }, [])

//   return (
//     <>
//       {getApiLoading ? (
//         <Spinner />
//       ) : (
//         <>
//           {windowSize.width > 450 ? (
//             <div className='d-flex justify-content-center align-items-center min-vh-100 text-black'>
//               <div className='company-container container-border d-flex flex-column justify-content-end'>
//                 <div className='font-size-24 text-center'>
//                   <span className='fw-bold'>{formatMessage({id: 'Enter your Linkedin'})}</span>
//                   <span>{formatMessage({id: ' Login and Password'})}</span>
//                 </div>
//                 <div className=' mt-10 '>
//                   <div className='d-flex flex-row justify-content-between'>
//                     <div className='col-6'>
//                       <div className='d-flex justify-content-start'>
//                         <img src={plant} className='plant' alt='plant' />
//                         <div className='d-flex flex-column mb-2'>
//                           <h2 className='font-size-20 fw-bold m-0 mb-2'>
//                             {selectedPlan[0]?.title}
//                           </h2>
//                           <span className='font-size-18 fw-semibold fst-italic'>
//                             {formatMessage({
//                               id: `${selectedPlan[0]?.trial_period} ${selectedPlan[0]?.trial_period_unit}s Free trial`,
//                             })}
//                           </span>
//                           {/* <div className='change-plan-button'>
//                       <BasicButton
//                         height='44px'
//                         border='1px solid #F5F8FA'
//                         color='#4776E6'
//                         textColor='#FFFFFF'
//                         padding='8px 20px'
//                         buttonText='Change Plan'
//                         minWidth={84}
//                         onClick={() => setShowBillingModal(true)}
//                       />
//                     </div> */}
//                           {/* <span className='d-flex align-items-center gap-2'>
//                       <p className='m-0 text-muted credit-button mt-2'>
//                         {' '}
//                         {formatMessage({id: '*No Credit Card Required'})}
//                       </p>
//                     </span> */}
//                         </div>
//                       </div>
//                       <div className='mt-6 pe-8'>
//                         {selectedPlan[0]?.features?.map((feature: any, index: number) => (
//                           <li className='plan-list' key={index}>
//                             {feature.title}
//                           </li>
//                         ))}
//                       </div>
//                     </div>
//                     <div className='col-6 ps-6'>
//                       <div className='font-size-14 mb-24px'>
//                         <span className='fw-bold'>
//                           {formatMessage({id: 'Your Linkedin credentials are fully encrypted'})}
//                         </span>
//                         {formatMessage({
//                           id: ' and required to perform automated actions in background.',
//                         })}
//                         <span className='fw-bold'>
//                           {formatMessage({
//                             id: ' We do not have direct access and control over your Linkedin',
//                           })}
//                         </span>
//                         {formatMessage({
//                           id: ' account and you can deactivate this connection in your settings anytime',
//                         })}
//                       </div>
//                       <Formik
//                         initialValues={initialValues}
//                         validationSchema={linkedinSchema}
//                         onSubmit={linkedinConnect}
//                         validateOnMount
//                       >
//                         {(formik) => {
//                           return (
//                             <Form>
//                               <TextInput
//                                 fieldType={'text'}
//                                 fieldName={'linkedinEmail'}
//                                 formik={formik}
//                                 placeholder={formatMessage({id: 'Linkedin User'})}
//                                 label={formatMessage({id: 'Linkedin User'})}
//                                 toolTipText={formatMessage({id: 'GLOBAL.TOOLTIP.LINKEDIN.EMAIL'})}
//                                 isStarRequired={true}
//                               />
//                               <TextInput
//                                 fieldType={'text'}
//                                 fieldName={'linkedinPassword'}
//                                 formik={formik}
//                                 isPassword={true}
//                                 placeholder={formatMessage({id: 'Linkedin Password'})}
//                                 label={formatMessage({id: 'Linkedin Password'})}
//                                 toolTipText={formatMessage({
//                                   id: 'GLOBAL.TOOLTIP.LINKEDIN.PASSWORD',
//                                 })}
//                                 isStarRequired={true}
//                               />
//                               <div className='d-flex justify-content-end'>
//                                 <CustomButton
//                                   isSubmitting={formik.isSubmitting}
//                                   isValid={formik.isValid}
//                                   buttonText={formatMessage({id: 'Continue'})}
//                                   loading={loading}
//                                   height={48}
//                                   marginButtom={'m-0'}
//                                 />
//                               </div>
//                             </Form>
//                           )
//                         }}
//                       </Formik>
//                     </div>
//                     {/* <div className='d-flex'>
//                 <img src={plant} className='align-self-start mt-2 me-4' alt='plant' />
//                 <div className='d-flex flex-column mb-2'>
//                   <h2 className='font-size-24 m-0 color-plan mb-2'>{selectedPlan[0]?.title}</h2>
//                   <span className='d-flex align-items-center gap-2'>
//                     <p className='m-0 text-muted font-size-10 free-color-trail'>
//                       {formatMessage({id: `${selectedPlan[0]?.trial_period} ${selectedPlan[0]?.trial_period_unit}s Free Trial`})}
//                     </p>
//                   </span>
//                   <div className='change-plan-button'>
//                     <BasicButton
//                       height='44px'
//                       border='1px solid #F5F8FA'
//                       color='#4776E6'
//                       textColor='#FFFFFF'
//                       padding='8px 20px'
//                       buttonText='Change Plan'
//                       minWidth={84}
//                       onClick={() => setShowBillingModal(true)}
//                     />
//                   </div>
//                   <span className='d-flex align-items-center gap-2'>
//                     <p className='m-0 text-muted credit-button mt-2'>
//                       {' '}
//                       {formatMessage({id: '*No Credit Card Required'})}
//                     </p>
//                   </span>
//                 </div>
//               </div>

//               <div className='flex-end'>
//                 <div>
//                   {selectedPlan[0]?.features?.map((feature: any, index: number) => (
//                     <li className='plan-list' key={index}>
//                       {feature.title}
//                     </li>
//                   ))}
//                 </div>
//               </div> */}
//                   </div>
//                 </div>
//                 {/* <div className='align-self-end me-5'>
//             <button
//               className='btn btn_bg_color text-white justify-content-end me-3'
//               disabled={loading}
//               onClick={() => {
//                 setNewTeam(undefined)
//                 if (selectedPlan?.length > 0) {
//                   onUpgradePlan(selectedPlan[0]?.id)
//                 }
//               }}
//             >
//               {loading ? (
//                 <span className='indicator-progress' style={{display: 'block'}}>
//                   {formatMessage({id: 'Please wait...'})}
//                   <span className='spinner-border spinner-border-sm align-middle ms-2'></span>
//                 </span>
//               ) : (
//                 <span>{formatMessage({id: 'Next'})}</span>
//               )}
//             </button>
//           </div> */}
//               </div>
//             </div>
//           ) : (
//             <>
//               <div style={{backgroundColor: 'white'}}>
//                 <div className='d-flex flex-column w-100 p-5 align-items-center justify-content-center'>
//                   <div className='founder-create-logo'>
//                     <img
//                       src={toAbsoluteUrl('/media/logos/DripFunnelLogo.svg')}
//                       alt='Logo'
//                       style={{height: '32px'}}
//                     />
//                   </div>
//                   <div className='d-flex flex-center flex-column w-100'>
//                     <div className='mb-10 w-100'>
//                       <div className='font-size-16 text-center'>
//                         <span className='fw-bold'>
//                           {formatMessage({id: 'Enter your Linkedin'})}
//                         </span>
//                         <br />
//                         <span>{formatMessage({id: ' Login and Password'})}</span>
//                       </div>
//                       <div className=' mt-10 '>
//                         <div className='d-flex flex-column justify-content-between'>
//                           <div className='col-12 mb-5'>
//                             <Accordion>
//                               <Accordion.Item eventKey='0'>
//                                 <Accordion.Header>
//                                   <div className='d-flex justify-content-start'>
//                                     <img src={plant} className='plant mt-3' alt='plant' />
//                                     <div className='d-flex flex-column'>
//                                       <h2 className='font-size-16 fw-bold m-0 mb-2'>
//                                         {selectedPlan[0]?.title}
//                                       </h2>
//                                       <span className='font-size-14 fw-semibold fst-italic'>
//                                         {formatMessage({
//                                           id: `${selectedPlan[0]?.trial_period} ${selectedPlan[0]?.trial_period_unit}s Free trial`,
//                                         })}
//                                       </span>
//                                       {/* <div className='change-plan-button'>
//                       <BasicButton
//                         height='44px'
//                         border='1px solid #F5F8FA'
//                         color='#4776E6'
//                         textColor='#FFFFFF'
//                         padding='8px 20px'
//                         buttonText='Change Plan'
//                         minWidth={84}
//                         onClick={() => setShowBillingModal(true)}
//                       />
//                     </div> */}
//                                       {/* <span className='d-flex align-items-center gap-2'>
//                       <p className='m-0 text-muted credit-button mt-2'>
//                         {' '}
//                         {formatMessage({id: '*No Credit Card Required'})}
//                       </p>
//                     </span> */}
//                                     </div>
//                                   </div>
//                                 </Accordion.Header>
//                                 <Accordion.Body>
//                                   <div className='green-tick pe-8'>
//                                     {selectedPlan[0]?.features?.map(
//                                       (feature: any, index: number) => (
//                                         <li className='plan-list' key={index}>
//                                           {feature.title}
//                                         </li>
//                                       )
//                                     )}
//                                   </div>
//                                 </Accordion.Body>
//                               </Accordion.Item>
//                             </Accordion>
//                           </div>
//                           <div className='col-12'>
//                             <div className='font-size-14 mb-24px'>
//                               <span className='fw-bold'>
//                                 {formatMessage({
//                                   id: 'Your Linkedin credentials are fully encrypted',
//                                 })}
//                               </span>
//                               {formatMessage({
//                                 id: ' and required to perform automated actions in background.',
//                               })}
//                               <span className='fw-bold'>
//                                 {formatMessage({
//                                   id: ' We do not have direct access and control over your Linkedin',
//                                 })}
//                               </span>
//                               {formatMessage({
//                                 id: ' account and you can deactivate this connection in your settings anytime',
//                               })}
//                             </div>
//                             <Formik
//                               initialValues={initialValues}
//                               validationSchema={linkedinSchema}
//                               onSubmit={linkedinConnect}
//                               validateOnMount
//                             >
//                               {(formik) => {
//                                 return (
//                                   <Form>
//                                     <TextInput
//                                       fieldType={'text'}
//                                       fieldName={'linkedinEmail'}
//                                       formik={formik}
//                                       placeholder={formatMessage({id: 'Linkedin User'})}
//                                       label={formatMessage({id: 'Linkedin User'})}
//                                       toolTipText={formatMessage({
//                                         id: 'GLOBAL.TOOLTIP.LINKEDIN.EMAIL',
//                                       })}
//                                       isStarRequired={true}
//                                     />
//                                     <TextInput
//                                       fieldType={'text'}
//                                       fieldName={'linkedinPassword'}
//                                       formik={formik}
//                                       isPassword={true}
//                                       placeholder={formatMessage({id: 'Linkedin Password'})}
//                                       label={formatMessage({id: 'Linkedin Password'})}
//                                       toolTipText={formatMessage({
//                                         id: 'GLOBAL.TOOLTIP.LINKEDIN.PASSWORD',
//                                       })}
//                                       isStarRequired={true}
//                                     />
//                                     <div className='d-flex justify-content-end'>
//                                       <CustomButton
//                                         isSubmitting={formik.isSubmitting}
//                                         isValid={formik.isValid}
//                                         buttonText={formatMessage({id: 'Continue'})}
//                                         loading={loading}
//                                         height={48}
//                                         marginButtom={'m-0'}
//                                       />
//                                     </div>
//                                   </Form>
//                                 )
//                               }}
//                             </Formik>
//                           </div>
//                           {/* <div className='d-flex'>
//                 <img src={plant} className='align-self-start mt-2 me-4' alt='plant' />
//                 <div className='d-flex flex-column mb-2'>
//                   <h2 className='font-size-24 m-0 color-plan mb-2'>{selectedPlan[0]?.title}</h2>
//                   <span className='d-flex align-items-center gap-2'>
//                     <p className='m-0 text-muted font-size-10 free-color-trail'>
//                       {formatMessage({id: `${selectedPlan[0]?.trial_period} ${selectedPlan[0]?.trial_period_unit}s Free Trial`})}
//                     </p>
//                   </span>
//                   <div className='change-plan-button'>
//                     <BasicButton
//                       height='44px'
//                       border='1px solid #F5F8FA'
//                       color='#4776E6'
//                       textColor='#FFFFFF'
//                       padding='8px 20px'
//                       buttonText='Change Plan'
//                       minWidth={84}
//                       onClick={() => setShowBillingModal(true)}
//                     />
//                   </div>
//                   <span className='d-flex align-items-center gap-2'>
//                     <p className='m-0 text-muted credit-button mt-2'>
//                       {' '}
//                       {formatMessage({id: '*No Credit Card Required'})}
//                     </p>
//                   </span>
//                 </div>
//               </div>

//               <div className='flex-end'>
//                 <div>
//                   {selectedPlan[0]?.features?.map((feature: any, index: number) => (
//                     <li className='plan-list' key={index}>
//                       {feature.title}
//                     </li>
//                   ))}
//                 </div>
//               </div> */}
//                         </div>
//                       </div>
//                     </div>
//                   </div>
//                 </div>
//               </div>
//             </>
//           )}
//         </>
//       )}
//     </>
//   )
// }
