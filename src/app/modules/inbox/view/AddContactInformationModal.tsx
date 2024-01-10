import {Form, Formik} from 'formik'
import {Modal} from 'react-bootstrap'
import {useIntl} from 'react-intl'
import TextInput from '../../widgets/components/Input/TextInput'
import {BasicButton} from '../../widgets/components/UI/BasicButton'
import {CustomButton} from '../../widgets/components/UI/CustomButton'
import TextArea from '../../widgets/components/Input/TextArea'

export const AddContactInformationModal = ({
  openAddContactInfoModal,
  setOpenAddContactInfoModal,
}: {
  openAddContactInfoModal: boolean
  setOpenAddContactInfoModal: (value: boolean) => void
}) => {
  const {formatMessage} = useIntl()

  const initialValues = {
    notes: '',
  }

  return (
    <>
      <Modal
        show={openAddContactInfoModal}
        onHide={() => setOpenAddContactInfoModal(false)}
        aria-labelledby='contained-modal-title-vcenter'
        centered
      >
        <Formik initialValues={initialValues} onSubmit={() => {}}>
          {(formik) => {
            return (
              <Form>
                <Modal.Header closeButton className='border-bottom-0 pb-0'>
                  <div className='font-size-16 font-weight-600 text-black'>
                    {formatMessage({id: 'Contact information'})}
                  </div>
                </Modal.Header>
                <Modal.Body>
                  <div>
                    <TextInput
                      fieldType={'text'}
                      label={formatMessage({id: 'Enter email address'})}
                      fieldName={'email'}
                      formik={formik}
                      placeholder={formatMessage({id: 'Email address'})}
                      // toolTipText={formatMessage({id: 'GLOBAL.TOOLTIP.REGISTRATION.FIRST_NAME'})}
                      // isStarRequired={true}
                    />
                    <TextInput
                      fieldType={'text'}
                      label={formatMessage({id: 'Enter phone number'})}
                      fieldName={'phoneNumber'}
                      formik={formik}
                      placeholder={formatMessage({id: 'Phone number'})}
                      // toolTipText={formatMessage({id: 'GLOBAL.TOOLTIP.REGISTRATION.FIRST_NAME'})}
                      // isStarRequired={true}
                    />
                  </div>
                </Modal.Body>
                <Modal.Footer className='pt-0 border-top-0'>
                  <div className='w-100 d-flex justify-content-end gap-3'>
                    <BasicButton
                      height='40px'
                      border='1px solid var(--orange-color)'
                      color='#fff'
                      textColor='var(--orange-color)'
                      padding='12px 16px'
                      onClick={() => {
                        setOpenAddContactInfoModal(false)
                      }}
                      buttonText='Cancel'
                      minWidth={56}
                    />
                    <CustomButton
                      isSubmitting={formik.isSubmitting}
                      isValid={formik.isValid}
                      buttonText={formatMessage({id: 'Save'})}
                      //   loading={campaignModalLoader}
                      height={40}
                      marginButtom={'mb-0'}
                    />
                  </div>
                </Modal.Footer>
              </Form>
            )
          }}
        </Formik>
      </Modal>
    </>
  )
}
