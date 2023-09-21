import {useRef, useState} from 'react'
import {useIntl} from 'react-intl'
import {Table} from 'react-bootstrap'
import '../styles/_activity.scss'
import {PageTitle} from '../../../../../src/_metronic/layout/core/index'
// @ts-ignore
import Slider from 'rc-slider'
import 'rc-slider/assets/index.css'
import {handleRender} from '../../wizards/components/TooltipSlider'

export function Activity() {
  const {formatMessage} = useIntl()
  const range = useRef(0)
  const perdaylimit = 40

  const [lowerLimitValue, setLowerLimitValue] = useState(0)
  const [upperLimitValue, setUpperLimitValue] = useState(40)
  const lower = useRef(0)
  const upper = useRef(40)
  const lowerLimit = useRef(0)
  const upperLimit = useRef(20)

  const [connectionlowerLimitValue, setConnectionLowerLimitValue] = useState(0)
  const [connectionUpperLimitValue, setConnectionUpperLimitValue] = useState(40)
  const connectionLower = useRef(0)
  const connectionUpper = useRef(40)
  const connectionLowerLimit = useRef(0)
  const connectionUpperLimit = useRef(20)

  const [likeslowerLimitValue, setLikesLowerLimitValue] = useState(0)
  const [likesUpperLimitValue, setLikesUpperLimitValue] = useState(40)
  const likesLower = useRef(0)
  const likesUpper = useRef(40)
  const likesLowerLimit = useRef(0)
  const likesUpperLimit = useRef(20)

  const [commentslowerLimitValue, setCommentsLowerLimitValue] = useState(0)
  const [commentsUpperLimitValue, setCommentsUpperLimitValue] = useState(40)
  const commentsLower = useRef(0)
  const commentsUpper = useRef(40)
  const commentsLowerLimit = useRef(0)
  const commentsUpperLimit = useRef(20)

  const [messagelowerLimitValue, setMessageLowerLimitValue] = useState(0)
  const [messageUpperLimitValue, setMessageUpperLimitValue] = useState(40)
  const messageLower = useRef(0)
  const messageUpper = useRef(40)
  const messageLowerLimit = useRef(0)
  const messageUpperLimit = useRef(20)

  const [endorsementslowerLimitValue, setEndorsementsLowerLimitValue] = useState(0)
  const [endorsementsUpperLimitValue, setEndorsementsUpperLimitValue] = useState(40)
  const endorsementsLower = useRef(0)
  const endorsementsUpper = useRef(40)
  const endorsementsLowerLimit = useRef(0)
  const endorsementsUpperLimit = useRef(20)

  const handleEndorsementsChange = () => {
    if (endorsementsUpper.current <= perdaylimit) {
      if (endorsementsUpper.current !== endorsementsUpperLimit.current && range.current !== 0) {
        endorsementsLowerLimit.current = endorsementsUpper.current - range.current
        endorsementsUpperLimit.current = endorsementsUpper.current
      } else if (endorsementsUpper.current !== endorsementsLowerLimit.current && range.current !== 0) {
        endorsementsUpperLimit.current = endorsementsLower.current + range.current
        endorsementsLowerLimit.current = endorsementsLower.current
      } else {
        endorsementsLowerLimit.current = endorsementsLower.current
        endorsementsUpperLimit.current = endorsementsUpper.current
      }
      setEndorsementsLowerLimitValue(endorsementsUpperLimit.current - range.current)
      setEndorsementsUpperLimitValue(endorsementsUpperLimit.current)
      if (range.current === 0) {
        setEndorsementsLowerLimitValue(endorsementsLower.current)
        setEndorsementsUpperLimitValue(endorsementsUpper.current)
      }
    }
  }

  const handleMessageChange = () => {
    if (messageUpper.current <= perdaylimit) {
      if (messageUpper.current !== messageUpperLimit.current && range.current !== 0) {
        messageLowerLimit.current = messageUpper.current - range.current
        messageUpperLimit.current = messageUpper.current
      } else if (messageUpper.current !== messageLowerLimit.current && range.current !== 0) {
        messageUpperLimit.current = messageLower.current + range.current
        messageLowerLimit.current = messageLower.current
      } else {
        messageLowerLimit.current = messageLower.current
        messageUpperLimit.current = messageUpper.current
      }
      setMessageLowerLimitValue(messageUpperLimit.current - range.current)
      setMessageUpperLimitValue(messageUpperLimit.current)
      if (range.current === 0) {
        setMessageLowerLimitValue(messageLower.current)
        setMessageUpperLimitValue(messageUpper.current)
      }
    }
  }

  const handleConnectionRequestChange = () => {
    if (connectionUpper.current <= perdaylimit) {
      if (connectionUpper.current !== connectionUpperLimit.current && range.current !== 0) {
        connectionLowerLimit.current = connectionUpper.current - range.current
        connectionUpperLimit.current = connectionUpper.current
      } else if (connectionUpper.current !== connectionLowerLimit.current && range.current !== 0) {
        connectionUpperLimit.current = connectionLower.current + range.current
        connectionLowerLimit.current = connectionLower.current
      } else {
        connectionLowerLimit.current = connectionLower.current
        connectionUpperLimit.current = connectionUpper.current
      }
      setConnectionLowerLimitValue(connectionUpperLimit.current - range.current)
      setConnectionUpperLimitValue(connectionUpperLimit.current)
      if (range.current === 0) {
        setConnectionLowerLimitValue(connectionLower.current)
        setConnectionUpperLimitValue(connectionUpper.current)
      }
    }
  }

  const handleCommentsChange = () => {
    if (commentsUpper.current <= perdaylimit) {
      if (commentsUpper.current !== commentsUpperLimit.current && range.current !== 0) {
        commentsLowerLimit.current = commentsUpper.current - range.current
        commentsUpperLimit.current = commentsUpper.current
      } else if (commentsUpper.current !== commentsLowerLimit.current && range.current !== 0) {
        commentsUpperLimit.current = commentsLower.current + range.current
        commentsLowerLimit.current = commentsLower.current
      } else {
        commentsLowerLimit.current = commentsLower.current
        commentsUpperLimit.current = commentsUpper.current
      }
      setCommentsLowerLimitValue(commentsUpperLimit.current - range.current)
      setCommentsUpperLimitValue(commentsUpperLimit.current)
      if (range.current === 0) {
        setCommentsLowerLimitValue(commentsLower.current)
        setCommentsUpperLimitValue(commentsUpper.current)
      }
    }
  }

  const handlePostLikesChange = () => {
    if (likesUpper.current <= perdaylimit) {
      if (likesUpper.current !== likesUpperLimit.current && range.current !== 0) {
        likesLowerLimit.current = likesUpper.current - range.current
        likesUpperLimit.current = likesUpper.current
      } else if (likesUpper.current !== likesLowerLimit.current && range.current !== 0) {
        likesUpperLimit.current = likesLower.current + range.current
        likesLowerLimit.current = likesLower.current
      } else {
        likesLowerLimit.current = likesLower.current
        likesUpperLimit.current = likesUpper.current
      }
      setLikesLowerLimitValue(likesUpperLimit.current - range.current)
      setLikesUpperLimitValue(likesUpperLimit.current)
      if (range.current === 0) {
        setLikesLowerLimitValue(likesLower.current)
        setLikesUpperLimitValue(likesUpper.current)
      }
    }
  }

  const handleChange = () => {
    if (upper.current <= perdaylimit) {
      if (upper.current !== upperLimit.current && range.current !== 0) {
        lowerLimit.current = upper.current - range.current
        upperLimit.current = upper.current
      } else if (lower.current !== lowerLimit.current && range.current !== 0) {
        upperLimit.current = lower.current + range.current
        lowerLimit.current = lower.current
      } else {
        lowerLimit.current = lower.current
        upperLimit.current = upper.current
      }
      setLowerLimitValue(upperLimit.current - range.current)
      setUpperLimitValue(upperLimit.current)
      if (range.current === 0) {
        setLowerLimitValue(lower.current)
        setUpperLimitValue(upper.current)
      }
    }
  }

  const rangeArr = [
    {rangeId: 5, range: '5'},
    {rangeId: 7, range: '7'},
    {rangeId: 10, range: '10'},
  ]

  const handleOnChangeRange = (rangeValue: any) => {
    range.current = rangeValue
    lower.current = lowerLimit.current
    upper.current = upperLimit.current
    connectionLower.current = connectionLowerLimit.current
    connectionUpper.current = connectionUpperLimit.current
    likesLower.current = likesLowerLimit.current
    likesUpper.current = likesUpperLimit.current
    commentsLower.current = commentsLowerLimit.current
    commentsUpper.current = commentsUpperLimit.current
    messageLower.current = messageLowerLimit.current
    messageUpper.current = messageUpperLimit.current
    endorsementsUpper.current = endorsementsUpperLimit.current
    endorsementsLower.current = endorsementsLowerLimit.current
    handleChange()
    handleConnectionRequestChange()
    handlePostLikesChange()
    handleCommentsChange()
    handleMessageChange()
    handleEndorsementsChange()
  }

  return (
    <>
      <PageTitle
        // breadcrumbs={<></>}
        description={formatMessage({id: 'Activity'})}
      >
        {formatMessage({id: 'Activity'})}
      </PageTitle>
      <div className='d-md-flex flex-md-row d-flex flex-column'>
        <div className='settings-profile-container w-md-50'>
          <div className='card row'>
            <div className='card-body'>
              <div className='d-md-flex justify-content-between'>
                <div>
                  <h1 className='activity-heading fw-bold fs-4 text-dark mb-4'>
                    {formatMessage({id: "Today's Usage"})}
                  </h1>
                </div>
                <div>
                  <select
                    name=''
                    id=''
                    className=' form-select mb-3 height-36px d-flex align-items-center font-weight-400 font-size-12 cursor-pointer pb-2'
                    onChange={(e) => handleOnChangeRange(parseInt(e.target.value))}
                    value={range.current}
                  >
                    {' '}
                    <option value={0} key={0} selected>
                      Select a Range
                    </option>
                    {rangeArr &&
                      rangeArr?.map(({rangeId, range}: any) => (
                        <option value={rangeId} key={rangeId}>
                          {range}
                        </option>
                      ))}
                  </select>
                </div>
              </div>

              <div className='table table-responsive h-100'>
                <Table className='w-100'>
                  <tbody>
                    <tr className='table-tbody-row'>
                      <td>{formatMessage({id: 'Profile Views'})}</td>
                      <td className='w-50 pt-5'>
                        <Slider
                          range
                          allowCross={false}
                          defaultValue={[lowerLimit.current, upperLimit.current]}
                          min={0}
                          max={75}
                          onChange={(e: any) => {
                            lower.current = e[0]
                            upper.current = e[1]
                            handleChange()
                          }}
                          handleRender={handleRender}
                          value={[lowerLimitValue, upperLimitValue]}
                        />{' '}
                      </td>
                      <td>75</td>
                    </tr>
                    <tr className='table-tbody-row'>
                      <td>{formatMessage({id: 'Connection Requests'})}</td>
                      <td className='w-50 pt-5'>
                        <Slider
                          range
                          allowCross={false}
                          defaultValue={[
                            connectionLowerLimit.current,
                            connectionUpperLimit.current,
                          ]}
                          min={0}
                          max={75}
                          onChange={(e: any) => {
                            connectionLower.current = e[0]
                            connectionUpper.current = e[1]
                            handleConnectionRequestChange()
                          }}
                          handleRender={handleRender}
                          value={[connectionlowerLimitValue, connectionUpperLimitValue]}
                        />{' '}
                      </td>
                      <td>75</td>
                    </tr>
                    <tr className='table-tbody-row'>
                      <td>{formatMessage({id: 'Post Likes'})}</td>
                      <td className='w-50 pt-5'>
                        <Slider
                          range
                          allowCross={false}
                          defaultValue={[
                            likesLowerLimit.current,
                            likesUpperLimit.current,
                          ]}
                          min={0}
                          max={75}
                          onChange={(e: any) => {
                            likesLower.current = e[0]
                            likesUpper.current = e[1]
                            handlePostLikesChange()
                          }}
                          handleRender={handleRender}
                          value={[likeslowerLimitValue, likesUpperLimitValue]}
                        />{' '}
                      </td>
                      <td>75</td>
                    </tr>
                    <tr className='table-tbody-row'>
                      <td>{formatMessage({id: 'Post Comments'})}</td>
                      <td className='w-50 pt-5'>
                        {' '}
                        <Slider
                          range
                          allowCross={false}
                          defaultValue={[
                            commentsLowerLimit.current,
                            commentsUpperLimit.current,
                          ]}
                          min={0}
                          max={75}
                          onChange={(e: any) => {
                            commentsLower.current = e[0]
                            commentsUpper.current = e[1]
                            handleCommentsChange()
                          }}
                          handleRender={handleRender}
                          value={[commentslowerLimitValue, commentsUpperLimitValue]}
                        />{' '}
                      </td>
                      <td>75</td>
                    </tr>
                    <tr className='table-tbody-row'>
                      <td>{formatMessage({id: 'Messages'})}</td>
                      <td className='w-50 pt-5'>
                      <Slider
                          range
                          allowCross={false}
                          defaultValue={[
                            messageLowerLimit.current,
                            messageUpperLimit.current,
                          ]}
                          min={0}
                          max={75}
                          onChange={(e: any) => {
                            messageLower.current = e[0]
                            messageUpper.current = e[1]
                            handleMessageChange()
                          }}
                          handleRender={handleRender}
                          value={[messagelowerLimitValue, messageUpperLimitValue]}
                        />{' '}
                      </td>
                      <td>75</td>
                    </tr>
                    <tr className='table-tbody-row'>
                      <td>{formatMessage({id: 'Endorsements'})}</td>
                      <td className='w-50 pt-5'>
                        {' '}
                        <Slider
                          range
                          allowCross={false}
                          defaultValue={[
                            endorsementsLowerLimit.current,
                            endorsementsUpperLimit.current,
                          ]}
                          min={0}
                          max={75}
                          onChange={(e: any) => {
                            endorsementsLower.current = e[0]
                            endorsementsUpper.current = e[1]
                           handleEndorsementsChange()
                          }}
                          handleRender={handleRender}
                          value={[endorsementslowerLimitValue, endorsementsUpperLimitValue]}
                        />{' '}
                      </td>
                      <td>75</td>
                    </tr>
                  </tbody>
                </Table>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  )
}
