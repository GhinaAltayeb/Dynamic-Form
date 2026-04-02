import React from 'react'

const TextAreaField = React.memo(({ value, onChange, config }) => {
    return (
        <div className='form-group'>
            <label>{config.label}</label>
            <textarea
                value={value || ""}
                onChange={(e) => onChange(e.target.value)}
            />
        </div>
    )
})

export default TextAreaField