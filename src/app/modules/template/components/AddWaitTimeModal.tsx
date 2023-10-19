import React, {Dispatch, SetStateAction, useEffect, useState} from 'react'
import {Modal} from 'react-bootstrap'
import {useIntl} from 'react-intl'
import * as Yup from 'yup'
import {Form, Formik} from 'formik'
import {BasicButton} from '../../widgets/components/UI/BasicButton'
import TextInput from '../../widgets/components/Input/TextInput'
import {CustomButton} from '../../widgets/components/UI/CustomButton'
import {SelectInput} from '../../widgets/components/Input/SelectInput'
import {getSingleWorkflowStepValues, updateWorkflowStep} from '../core/_requests'
import {toast} from 'react-toastify'
import {workflowStepValue} from '../core/models/_workflowStepValues'

export const AddWaitTimeModal = ({
  openTimeModal,
  setOpenTimeModal,
  delayTimeLoader,
  setdelayTimeLoader,
  workflowStepId,
}: {
  openTimeModal: boolean
  setOpenTimeModal: Dispatch<SetStateAction<boolean>>
  delayTimeLoader: boolean
  setdelayTimeLoader: Dispatch<SetStateAction<boolean>>
  workflowStepId: number | null
}) => {
  const {formatMessage} = useIntl()
  const [valueData, setValueData] = useState<workflowStepValue>()
  const initialValues = {
    delayTime: '',
    timeUnit: '',
  }
  const workflowSchema = Yup.object().shape({
    delayTime: Yup.string()
      .max(2, formatMessage({id: 'The field may not be greater than two characters'}))
      .required('Delay time is required'),
    timeUnit: Yup.string()
      .max(2, formatMessage({id: 'The field may not be greater than two characters'}))
      .required('Time unit is required'),
  })

  const handleUpdateDelayTimeValue = async (delayTime: string, unitTime: string) => {
    try {
      setdelayTimeLoader(true)
      const {
        data: {success, errors},
      } = await updateWorkflowStep(delayTime, unitTime, workflowStepId)
      if (success) {
        setOpenTimeModal(false)
        setdelayTimeLoader(false)
        toast.success(formatMessage({id: 'Message saved successfully'}))
      } else {
        setOpenTimeModal(false)
        errors.forEach((error: string) => {
          toast.error(formatMessage({id: error}))
        })
      }
    } catch (err) {
      setdelayTimeLoader(false)
      console.log(err)
    }
  }

  const getSingleWorkflowStepData = async (workflowStepId: number | null) => {
    try {
      const {
        data: {data, success, errors},
      } = await getSingleWorkflowStepValues(workflowStepId)

      if (success) {
        setValueData(data)
      } else {
        errors.forEach((error: string) => {
          toast.error(formatMessage({id: error}))
        })
      }
    } catch (err) {
      console.log(err)
    }
  }
  const unitOptions = [
    {id: '1', name: 'Days'},
    {id: '2', name: 'Hours'},
  ]
  useEffect(() => {
    if (workflowStepId) {
      getSingleWorkflowStepData(workflowStepId)
    }
  }, [workflowStepId])
  return (
    <>
      <Modal
        show={openTimeModal}
        onHide={() => {
          setOpenTimeModal(false)
        }}
        aria-labelledby='contained-modal-title-vcenter'
        centered
      >
        <Modal.Header closeButton className='border-bottom-0'>
          <div className='font-size-16 fw-bold'>
            {formatMessage({id: 'Delay before the next action:'})}
          </div>
        </Modal.Header>
        <Formik
          initialValues={initialValues}
          validationSchema={workflowSchema}
          onSubmit={(values, formikHelpers) => {
            handleUpdateDelayTimeValue(values.delayTime, values.timeUnit)
          }}
          validateOnMount
        >
          {(formik) => {
            if (valueData) {
              formik.initialValues.delayTime = valueData?.primaryValue
              formik.initialValues.timeUnit = valueData?.secondaryValue
            } else {
              formik.initialValues.delayTime = ''
              formik.initialValues.timeUnit = ''
            }
            return (
              <Form>
                <Modal.Body className='pt-0 pb-0'>
                  <div className='d-flex justify-content-center'>
                    <TextInput
                      fieldType={'number'}
                      fieldName={'delayTime'}
                      formik={formik}
                      placeholder={formatMessage({id: 'Enter time'})}
                      label={''}
                      isStarRequired={false}
                      isTooltipNotRequired={true}
                      width={4}
                    />
                    <div className='select-time-unit'>
                      <SelectInput
                        label={''}
                        isStarRequired={true}
                        fieldName={'timeUnit'}
                        placeholder={formatMessage({id: 'Select time Unit'})}
                        formik={formik}
                        options={unitOptions}
                        width={12}
                        height={'50px'}
                      />
                    </div>
                  </div>
                </Modal.Body>
                <Modal.Footer className='pt-0 border-top-0'>
                  <BasicButton
                    height='40px'
                    border='1px solid var(--orange-color)'
                    color='#fff'
                    textColor='var(--orange-color)'
                    padding='12px 16px'
                    onClick={() => {
                      setOpenTimeModal(false)
                    }}
                    buttonText='Cancel'
                    minWidth={56}
                    customClass='me-4'
                  />
                  <CustomButton
                    isSubmitting={formik.isSubmitting}
                    isValid={formik.isValid}
                    buttonText={formatMessage({id: 'Apply'})}
                    loading={delayTimeLoader}
                    isdisable={delayTimeLoader}
                    height={40}
                    marginButtom={'mb-0'}
                  />
                </Modal.Footer>
              </Form>
            )
          }}
        </Formik>
      </Modal>
    </>
  )
}
