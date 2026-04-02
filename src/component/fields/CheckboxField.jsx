import React from 'react'

const CheckboxField = React.memo(({ value, onChange, config, error }) => {
    return (
        <div className='form-group'>
            <label className='flex!'>
                <input
                    type="checkbox"
                    checked={!!value}
                    onChange={(e) => onChange(e.target.checked)}
                    className='w-auto! mr-2'
                />
                {config.label}
            </label>
            {error && <p className='error'>{error}</p>}
        </div>
    )
})

export default CheckboxField