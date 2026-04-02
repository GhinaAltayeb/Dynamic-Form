import { fieldRegistry } from '@/util/fieldRegistry'
import { validateField } from '@/util/validateField'
import React, { useState } from 'react'

const FormBuilder = ({ config }) => {
    const initialData = {}
    config.forEach((f) => {
        initialData[f.name] = f.defaultValue || ""
    })

    const [formData, setFormData] = useState(initialData)
    const [errors, setErrors] = useState({})

    const handleChange = (name, value) => {
        setFormData((prev) => ({
            ...prev,
            [name]: value
        }))

        const field = config.find((f) => f.name === name);
        const error = validateField(value, field.validation, {
            ...formData,
            [name]: value
        });

        setErrors((prev) => ({ ...prev, [name]: error }));
    }
    
    const handleSubmit = (e)=>{
        e.preventDefault()
        const newErrors = {}

        config.forEach((field) => {
            const error = validateField(
                formData[field.name],
                field.validation,
                formData
            )
            if (error) newErrors[field.name] = error
        })

        setErrors(newErrors);
        if (Object.keys(newErrors).length === 0) {
            console.log("Submitted:", formData)
            alert("form submitted successfully")
            setFormData({})
        }
    }
    return (
        <form onSubmit={handleSubmit} className='form-container'>
            {config.map((field)=>{
                const FieldComponent = fieldRegistry[field.type]
                if (!FieldComponent) return null
                
                return(
                    <FieldComponent 
                        key={field.name}
                        value={formData[field.name]}
                        onChange={(val) => handleChange(field.name, val)}
                        config={field}
                        error={errors[field.name]}
                    />
                )
            })}
            <button type="submit">Submit</button>
        </form>
    )
}

export default FormBuilder