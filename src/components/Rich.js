import React from 'react'

// Shows text with **bold** parts, so the content files stay plain text.
const Rich = ({ text }) =>
  text.split(/(\*\*[^*]+\*\*)/).map((part, index) =>
    part.startsWith('**') && part.endsWith('**') ? (
      <strong key={index}>{part.slice(2, -2)}</strong>
    ) : (
      <React.Fragment key={index}>{part}</React.Fragment>
    )
  )

export default Rich
