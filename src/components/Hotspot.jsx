import React from 'react'
import styles from './Hotspot.module.css'

function Hotspot({
  label,
  top,
  left,
  width,
  height,
  shape,
  onClick,
}) {
  return (
    <button
      type="button"
      className={`${styles.hotspot} ${
        shape === 'rounded-rectangle' ? styles.roundedRectangle : ''
      }`}
      style={{
        top: `${top}%`,
        left: `${left}%`,
        width: `${width}%`,
        height: `${height}%`,
      }}
      aria-label={label}
      onClick={onClick}
    />
  )
}

export default Hotspot
