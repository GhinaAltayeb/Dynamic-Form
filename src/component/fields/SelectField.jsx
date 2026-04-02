import React from 'react'

const SelectField = ({ value, onChange, config, error }) => {
    return (
        <div className='form-group'>
            <label htmlFor="">{config.label}</label>
            <select
                value={value || ""}
                onChange={(e)=>onChange(e.target.value)}
            >
                <option value="">Select ..</option>
                {config.options.map((opt,index)=>(
                    <option key={index} value={opt}>
                        {opt}
                    </option>
                ))}
            </select>
            {error && <p className='error'>{error}</p>}
        </div>
    )
}

export default SelectField