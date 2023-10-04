import React from 'react'
import {StepperComponent} from '../../../../_metronic/assets/ts/components'
import {useIntl} from 'react-intl'
import {useEffect, useRef, useState} from 'react'
import {Form, Formik} from 'formik'
import {toast} from 'react-toastify'
import {useAuth} from '../../auth'
import * as Yup from 'yup'
import {useNavigate, useParams} from 'react-router-dom'
import {AddLeadsPage} from './createCampaignSteps/AddLeadsPage'
import {SelectTimePreferences} from './createCampaignSteps/SelectTimePreferences'
import {AddAccountsPage} from './createCampaignSteps/AddAccountsPage'
import {SelectWorkflowPage} from './createCampaignSteps/SelectWorkflowPage'
import {CampaignSettingsPage} from './createCampaignSteps/CampaignSettingsPage'
import '../styles/_campaign.scss'

export const CreateCampaignFlowPage = () => {
  const navigate = useNavigate()
  const stepperRef = useRef<HTMLDivElement | null>(null)
  const stepper = useRef<StepperComponent | null>(null)
  const {formatMessage} = useIntl()

  // useStates
  const [, setsteps] = useState<any>(stepper.current?.currentStepIndex)
  const [saveBtnWorkflow, setSaveBtnWorkflow] = useState<boolean>(false)

  const loadStepper = () => {
    stepper.current = StepperComponent.createInsance(stepperRef.current as HTMLDivElement)
  }

  const prevStep = () => {
    if (!stepper.current) {
      return
    }

    stepper.current.goPrev()
    setsteps(stepper.current?.currentStepIndex)
  }

  const submitStep = () => {
    if (!stepper.current) {
      return
    }

    stepper.current.goNext()
    setsteps(stepper.current?.currentStepIndex)
    if (saveBtnWorkflow) {
      setSaveBtnWorkflow(false)
    }
  }

  useEffect(() => {
    if (!stepperRef.current) {
      return
    }
    loadStepper()
  }, [stepperRef])
  return (
    <>
      <div
        ref={stepperRef}
        className='stepper stepper-pills stepper-column d-flex flex-column flex-xl-row flex-row-fluid mx-5 font-size-13'
        id='kt_create_account_stepper'
      >
        <div className='card gap-5 w-100 p-4 rounded-0'>
          <div className='d-flex flex-row gap-md-20 gap-10 w-100 px-4 mt-5'>
            <div className='stepper-item current' data-kt-stepper-element='nav'>
              <div className='stepper-wrapper d-flex flex-md-row flex-column'>
                <div className='stepper-icon w-40px h-40px ms-md-0 ms-n8'>
                  <i className='stepper-check fas fa-check'></i>
                  <span className='stepper-number'>{formatMessage({id: '1'})}</span>
                </div>
                <div className='stepper-label mt-md-0 mt-2 ms-md-n3 ms-2 text-align-start'>
                  <h3 className='stepper-title font-size-13'>{formatMessage({id: 'Step 1'})}</h3>

                  <div className='stepper-desc fw-semibold font-size-12'>
                    {formatMessage({id: 'Add leads'})}
                  </div>
                </div>
              </div>
              <div className='stepper-line h-40px'></div>
            </div>
            <div className='stepper-item' data-kt-stepper-element='nav'>
              <div className='stepper-wrapper d-flex flex-md-row flex-column'>
                <div className='stepper-icon w-40px h-40px ms-md-0 ms-n5'>
                  <i className='stepper-check fas fa-check'></i>
                  <span className='stepper-number'>{formatMessage({id: '2'})}</span>
                </div>
                <div className='stepper-label mt-md-0 mt-2 ms-md-n3 ms-2'>
                  <h3 className='font-size-13 stepper-title'>{formatMessage({id: 'Step 2'})}</h3>
                  <div className='stepper-desc fw-semibold font-size-12'>
                    {formatMessage({id: 'Select a workflow'})}
                  </div>
                </div>
              </div>
              <div className='stepper-line h-40px'></div>
            </div>
            <div className='stepper-item' data-kt-stepper-element='nav'>
              <div className='stepper-wrapper d-flex flex-md-row flex-column'>
                <div className='stepper-icon w-40px h-40px ms-md-0 ms-n5'>
                  <i className='stepper-check fas fa-check'></i>
                  <span className='stepper-number'>{formatMessage({id: '3'})}</span>
                </div>
                <div className='stepper-label mt-md-0 mt-2 ms-md-n3 ms-2'>
                  <h3 className='font-size-13 stepper-title'>{formatMessage({id: 'Step 3'})}</h3>
                  <div className='stepper-desc fw-semibold font-size-12'>
                    {formatMessage({id: 'Select time preferences'})}
                  </div>
                </div>
              </div>
              <div className='stepper-line h-40px'></div>
            </div>
            <div className='stepper-item' data-kt-stepper-element='nav'>
              <div className='stepper-wrapper d-flex flex-md-row flex-column'>
                <div className='stepper-icon w-40px h-40px ms-md-0 ms-n5'>
                  <i className='stepper-check fas fa-check'></i>
                  <span className='stepper-number'>{formatMessage({id: '4'})}</span>
                </div>
                <div className='stepper-label mt-md-0 mt-2 ms-md-n3 ms-2'>
                  <h3 className='font-size-13 stepper-title'>{formatMessage({id: 'Step 4'})}</h3>
                  <div className='stepper-desc fw-semibold font-size-12'>
                    {formatMessage({id: 'Select account'})}
                  </div>
                </div>
              </div>
              <div className='stepper-line h-40px'></div>
            </div>
            <div className='stepper-item' data-kt-stepper-element='nav'>
              <div className='stepper-wrapper d-flex flex-md-row flex-column'>
                <div className='stepper-icon w-40px h-40px ms-md-0 ms-n5'>
                  <i className='stepper-check fas fa-check'></i>
                  <span className='stepper-number'>{formatMessage({id: '5'})}</span>
                </div>
                <div className='stepper-label mt-md-0 mt-2 ms-md-n3 ms-2'>
                  <h3 className='font-size-13 stepper-title'>{formatMessage({id: 'Step 5'})}</h3>
                  <div className='stepper-desc fw-semibold font-size-12'>
                    {formatMessage({id: 'Settings'})}
                  </div>
                </div>
              </div>
              <div className='stepper-line h-40px'></div>
            </div>
          </div>
          <div className='d-flex flex-row-fluid bg-body rounded'>
            <Formik
              //   validationSchema={}
              initialValues={() => console.log('hhh')}
              onSubmit={() => console.log('hiiii')}
            > 
              {(formik) => {
                return (
                  <Form className='py-2 w-100 px-3' noValidate id='kt_create_account_form'>
                    <div className='current' data-kt-stepper-element='content'>
                      <AddLeadsPage />
                    </div>
                    <div data-kt-stepper-element='content'>
                      <SelectWorkflowPage setSaveBtnWorkflow={setSaveBtnWorkflow} />
                    </div>
                    <div data-kt-stepper-element='content'>
                      <SelectTimePreferences />
                    </div>
                    <div data-kt-stepper-element='content'>
                      <AddAccountsPage />
                    </div>
                    <div data-kt-stepper-element='content'>
                      <CampaignSettingsPage />
                    </div>
                    <div className='d-flex flex-stack pt-10'>
                      <div className='d-flex gap-6 justify-content-end w-100'>
                        <button
                          type='button'
                          className='btn btn-lg btn-light me-3 w-md-auto w-50 border font-size-13 font-weight-400'
                          data-kt-stepper-action='previous'
                          onClick={prevStep}
                        >
                          {formatMessage({id: 'Go Back'})}
                        </button>
                        {(stepper.current?.currentStepIndex === 3 ||
                          stepper.current?.currentStepIndex === 4) && (
                          <button
                            type='button'
                            className='btn btn-primary text-white fw-bold w-md-auto w-50 font-size-13 font-weight-400'
                            onClick={submitStep}
                          >
                            {formatMessage({id: 'Save changes'})}
                          </button>
                        )}
                        {stepper.current?.currentStepIndex === 2 && (
                          <button
                            type='button'
                            className={`${
                              saveBtnWorkflow ? '' : 'disabled'
                            } btn btn-primary text-white fw-bold w-md-auto w-50 font-size-13 font-weight-400`}
                            onClick={submitStep}
                          >
                            {formatMessage({id: 'Select'})}
                          </button>
                        )}
                        {stepper.current?.currentStepIndex === 5 && (
                          <button
                            type='button'
                            className='btn btn-primary text-white fw-bold w-md-auto w-50 font-size-13 font-weight-400'
                            onClick={submitStep}
                          >
                            {formatMessage({id: 'Save & Launch'})}
                          </button>
                        )}
                        {(stepper.current?.currentStepIndex === 2 ||
                          stepper.current?.currentStepIndex === 3 ||
                          stepper.current?.currentStepIndex === 4 ||
                          stepper.current?.currentStepIndex === 5) && (
                          <button
                            type='button'
                            className='border border-primary btn text-primary w-md-auto w-50 font-size-13 font-weight-400'
                            onClick={() => navigate('/updates/templates')}
                          >
                            {formatMessage({id: 'Discard'})}
                          </button>
                        )}
                        {stepper.current?.currentStepIndex === 1 && (
                          <button
                            type='button'
                            className='border border-primary btn text-primary w-md-auto w-50 font-size-13 cursor-pointer'
                            onClick={() => navigate('/campaigns')}
                          >
                            {formatMessage({id: 'Discard'})}
                          </button>
                        )}
                        {stepper.current?.currentStepIndex === 1 && (
                          <button
                            type='button'
                            // disabled={
                            //   !formik.isValid ||
                            //   draftTemplateLoading ||
                            //   formik.isSubmitting ||
                            //   !formik.values.name ||
                            //   !formik.values.subject
                            // }
                            className='btn btn-lg btn-primary w-md-auto w-50 font-size-13 cursor-pointer'
                            onClick={submitStep}
                          >
                            {/* {!draftTemplateLoading && ( */}
                            <span className='indicator-label font-size-13 p-0'>
                              {formatMessage({id: 'Save changes'})}
                            </span>
                            {/* )}
                            {draftTemplateLoading && ( 
                              <span className='indicator-label font-size-13 p-0'>
                                {formatMessage({id: 'Please wait...'})}
                                <span className='spinner-border spinner-border-sm align-middle ms-2'></span>
                              </span>
                            {/* )} */}
                          </button>
                        )}
                      </div>
                    </div>
                  </Form>
                )
              }}
            </Formik>
          </div>
        </div>
      </div>
    </>
  )
}
