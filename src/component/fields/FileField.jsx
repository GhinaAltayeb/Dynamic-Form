import React from 'react'

const FileField = React.memo(({ onChange, config }) => {
    return (
        <div className='form-group'>
            <label>{config.label}</label>
            <input
                type="file"
                onChange={(e) => onChange(e.target.files[0])}
            />
        </div>
    )
})

export default FileField