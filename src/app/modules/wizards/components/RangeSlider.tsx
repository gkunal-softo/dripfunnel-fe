import React, {useEffect, useState} from 'react'
import ReactSlider from 'react-slider'

export function RangeSlider({
  initialValue,
  difference,
  perDayLimit,
}: {
  initialValue: number[]
  difference: number
  perDayLimit: number
}) {
  const [value, setValue] = useState(initialValue)

  const handleSliderChange = (newValue: any, index: any) => {
    if (newValue[0] + difference <= perDayLimit && newValue[1] <= perDayLimit) {
      if (index === 0) {
        newValue[1] = newValue[0] + difference
      } else {
        newValue[0] = newValue[1] - difference
      }
      setValue([...newValue])
    }
  }

  useEffect(() => {
    const handleDifferenceChange = () => {
      if (value[0] + difference <= perDayLimit && value[1] <= perDayLimit) {
        setValue((prevValue) => {
          const newValue = [...prevValue]
          if (newValue[0] + difference <= perDayLimit) {
            newValue[1] = newValue[0] + difference
          }
          return newValue
        })
      }
    }

    handleDifferenceChange()
  }, [difference, perDayLimit, value])

  return (
    <>
      <ReactSlider
        className='horizontal-slider'
        trackClassName='example-track'
        ariaLabel={['Lower thumb', 'Upper thumb']}
        ariaValuetext={(state) => `Thumb value ${state.valueNow}`}
        renderThumb={(props, state) => (
          <div {...props} className='custom-thumb-inner'>
            {state.valueNow}
          </div>
        )}
        pearling={true}
        min={0}
        max={75}
        value={value}
        onChange={handleSliderChange}
        minDistance={difference}
      />

      <div className='custom-slider-bar'>
        <div
          className='custom-slider-fill'
          style={{
            width: `${((value[1] - value[0]) / (75 - 0)) * 100}%`,
            left: `${((value[0] - 0) / (75 - 0)) * 100}%`,
          }}
        ></div>
      </div>
    </>
  )
}
