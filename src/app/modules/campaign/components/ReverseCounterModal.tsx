import React, {Dispatch, SetStateAction, useEffect, useRef, useState} from 'react'
import {Modal} from 'react-bootstrap'
import {useIntl} from 'react-intl'
import {BasicButton} from '../../widgets/components/UI/BasicButton'
import {toast} from 'react-toastify'

export const ReverseCounterModal = ({
  showCounterModal,
  setShowCounterModal,
  loadingBool,
  description,
  timeGap,
  getProfileInfo,
  functionCallBool,
}: {
  showCounterModal: boolean
  setShowCounterModal: Dispatch<SetStateAction<boolean>>
  loadingBool: boolean
  description: string
  timeGap: any
  getProfileInfo: () => void
  functionCallBool: boolean
}) => {
  const {formatMessage} = useIntl()
  const [time, setTime] = useState(0)
  const [isActive, setIsActive] = useState(false)
  useEffect(() => {
    if (timeGap < 300 && timeGap > 0 && showCounterModal) {
      setTime(timeGap)
      setIsActive(true)
    }
  }, [showCounterModal])
  useEffect(() => {
    let interval: any

    if (isActive && time > 0 && time < 300) {
      interval = setInterval(() => {
        setTime((prevTime) => prevTime - 1)
      }, 1000)
    }

    return () => {
      clearInterval(interval)
    }
  }, [isActive, time, functionCallBool])

  useEffect(() => {
    let intervalId: any

    intervalId = setInterval(() => {
      if (!functionCallBool) {
        getProfileInfo()
      } else {
        toast.success(formatMessage({id: 'Your account has been provisioned successfully'}))
        setShowCounterModal(false)
        clearInterval(intervalId)
        setIsActive(false)
        setTime(0)
        if (intervalId !== undefined) {
          console.log('Interval is still active.')
        }
      }
    }, 5000)
    return () => clearInterval(intervalId)
  }, [functionCallBool])

  //   useEffect(()=>{
  //     if(showCounterModal&&functionCallBool)
  //     setShowCounterModal(false)
  //   },[functionCallBool])

  const resetTimer = () => {
    setShowCounterModal(false)
    setIsActive(false)
    setTime(0)
  }

  const formatTime = (seconds: any) => {
    const minutes = Math.floor((seconds % 3600) / 60)
    const remainingSeconds = seconds % 60
    return (
      <span>
        {String(minutes).padStart(2, '0')}
        <span className='fs-2x'>m</span> {String(remainingSeconds).padStart(2, '0')}
        <span className='fs-2x'>s</span>
      </span>
    )
  }
  //   useEffect(()=>{
  //     let intervalId:any;
  //     if(!serverProvisioned || (time>0&&time<300)){
  //      intervalId = setInterval(()=> {
  //         if (serverProvisioned && time > 0 && time < 300) {
  //             toast.success(formatMessage({ id: "Your account has been provisioned successfully" }));
  //             setShowCounterModal(false);
  //             clearInterval(intervalId);
  //             setIsActive(false);
  //             setTime(0);
  //             return;
  //           } else if (time < 300 && time > 0 && !serverProvisioned) {
  //             getProfileInfo();
  //             console.log(serverProvisioned);
  //             console.log(time);
  //           }
  //       }, 60000)
  //     }
  //     return () => {
  //         if (serverProvisioned && time > 0 && time < 300) {
  //         clearInterval(intervalId)
  //         }
  //       }
  //   },[serverProvisioned,time])

  return (
    <Modal
      show={showCounterModal}
      onHide={() => resetTimer()}
      aria-labelledby='contained-modal-title-vcenter'
      centered
    >
      <Modal.Header closeButton>
        <h3>{formatMessage({id: 'Your account is being provisioned'})}</h3>
      </Modal.Header>
      <Modal.Body>
        {timeGap < 300 && timeGap > 0 && !functionCallBool && (
          <>
            <h5 className='fw-normal'>
              {formatMessage({id: 'Your account provisioning will finish in :'})}
            </h5>
            <div className='timer-container'>
              <div className='timer-display'>
                <div className='timer-value fs-3hx d-flex justify-content-center'>
                  {formatTime(time)}
                </div>
              </div>
              {/* <div className="timer-buttons">
        <button onClick={toggleTimer}>{isActive ? 'Pause' : 'Start'}</button>
        <button onClick={resetTimer}>Reset</button>
      </div> */}
            </div>
          </>
        )}
        {(timeGap >= 300 || timeGap <= 0) && !functionCallBool && (
          <div>
            <p>
              {formatMessage({
                id: 'Please reach out to our customer support using the link given below',
              })}
            </p>
            <a href='#'>{formatMessage({id: 'Contact Us'})}</a>
          </div>
        )}
      </Modal.Body>
      <Modal.Footer>
        <BasicButton
          height='40px'
          border='none'
          color='#F5F8FA'
          textColor='#7E8299'
          padding='12px 16px'
          onClick={() => {
            resetTimer()
          }}
          buttonText='Cancel'
          minWidth={56}
        />

        <BasicButton
          height='40px'
          border='1px solid #4776E6'
          color='#4776E6'
          textColor='white'
          padding='12px 24px'
          onClick={() => {}}
          buttonText={formatMessage({id: 'OK'})}
          minWidth={56}
          loading={loadingBool}
          disabled={loadingBool}
        />
      </Modal.Footer>
    </Modal>
  )
}
