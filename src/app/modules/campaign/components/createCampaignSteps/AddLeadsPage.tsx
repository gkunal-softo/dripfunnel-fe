import React, {useState} from 'react'
import addImg from '../../../../../_metronic/assets/images/images/data-room-step-img.png'
import {useIntl} from 'react-intl'
import '../../styles/_campaign.scss'
import {AddLeadsModal} from '../view/AddLeadsModal'

export const AddLeadsPage = () => {
  const {formatMessage} = useIntl()

  // useStates

  const [openLeadsModal, setOpenLeadsModal] = useState<boolean>(false)
  return (
    <>
      <div className='flex-xl-row flex-row-fluid mx-5'>
        <div>
          <h5>{formatMessage({id: 'Lists of leads'})}</h5>
        </div>
        <div className='add-leads-container'>
          <img className='rounded-circle' src={addImg} height='180px' width='180px' />
          <p className='fw-bold mt-11'>
            {formatMessage({id: 'Add leads from linkedin to this campaign'})}
          </p>
          <button className='btn mt-5 add-leads-btn' onClick={() => setOpenLeadsModal(true)}>
            {formatMessage({id: 'Add leads'})}
          </button>
        </div>
      </div>
      <AddLeadsModal openLeadsModal={openLeadsModal} setOpenLeadsModal={setOpenLeadsModal} />
    </>
  )
}
