import React from 'react'

export const LoadingPage = () => {
  return (
    <div className='w-full h-full'>
      <span className='indicator-progress' style={{display: 'block'}}>
        <span className='spinner-border spinner-border-sm align-middle ms-2'></span>
      </span>
    </div>
  )
}
