import React from 'react'

const RadioField = React.memo(({ value, onChange, config }) => {
    return (
        <div className='form-group radio'>
            <label>{config.label}</label>
            {config.options.map((o) => (
                <label key={o} className='flex!'>
                    <input
                        type="radio"
                        checked={value === o}
                        onChange={() => onChange(o)}
                        className='w-auto! mr-2'
                    />
                    {o}
                </label>
            ))}
        </div>
    )
})

export default RadioField