import React from 'react'
import RightContent from './RightContent'
import LeftContent from './LeftContent'

const Page1Content = (props) => {
  return (
    <div className='pb-17 pt-7 px-18 h-[90vh] flex justify-between items-center gap-10 ' >
        <LeftContent />
        <RightContent users={props.users} />
    </div>
  )
}

export default Page1Content