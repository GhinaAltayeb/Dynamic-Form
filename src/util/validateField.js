export const validateField = (value, rules, formData) => {
    if (!rules) return null

    if (rules.required) {
        if (!value) return "Required"
    }

    if (rules.minLength && value?.length < rules.minLength) {
        return `Min length ${rules.minLength}`
    }

    if (rules.maxLength && value?.length > rules.maxLength) {
        return `Max length ${rules.maxLength}`
    }

    if (rules.min && value < rules.min) {
        return `Min value ${rules.min}`
    }

    if (rules.max && value > rules.max) {
        return `Max value ${rules.max}`
    }

    if (rules.email) {
        const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!regex.test(value)) return "Invalid email"
    }

    if (rules.pattern && !rules.pattern.test(value)) {
        return "Invalid format"
    }

    if (rules.match && value !== formData[rules.match]) {
        return "Not matching"
    }

    if (rules.custom) {
        const res = rules.custom(value, formData)
        if (res !== true) return res
    }

    return null
}
