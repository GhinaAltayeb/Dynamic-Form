import React from 'react'

const InputField = ({ value, onChange, config, error }) => {
    return (
        <div className='form-group'>
            <label>{config.label}</label>
            <input
                type={config.type}
                value={value || ""}
                onChange={(e) => onChange(e.target.value)}
                disabled={config.disabled}
            />
            {error && <p className='error'>{error}</p>}
        </div>
    )
}

export default React.memo(InputField)

