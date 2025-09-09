import React from 'react'

const CardOne = ({bg, children}) => {
  return (
    <div className={`${bg}  p-6 rounded shadow-md`}>{children}</div>
  )
}

export default CardOne