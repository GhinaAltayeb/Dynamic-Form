export const formConfig = [
    {
        type: "text",
        name: "name",
        label: "Full Name",
        defaultValue: "",
        validation: { required: true, minLength: 3 },
    },
    {
        type: "email",
        name: "email",
        label: "Email",
        validation: { required: true, email: true },
    },
    {
        type: "password",
        name: "password",
        label: "Password",
        validation: { required: true, minLength: 6 },
    },
    {
        type: "password",
        name: "confirmPassword",
        label: "Confirm Password",
        validation: { match: "password" },
    },
    {
        type: "number",
        name: "age",
        label: "Age",
        validation: { min: 18, max: 60 },
    },
    {
        type: "select",
        name: "role",
        label: "Role",
        options: ["Admin", "User"],
    },
    {
        type: "radio",
        name: "gender",
        label: "Gender",
        options: ["Male", "Female"],
    },
    {
        type: "checkbox",
        name: "terms",
        label: "Accept Terms",
        validation: { required: true },
    },
    {
        type: "textarea",
        name: "bio",
        label: "Bio",
    },
    {
        type: "date",
        name: "dob",
        label: "Date of Birth",
    },
    {
        type: "file",
        name: "avatar",
        label: "Upload Avatar",
    },
    {
        type: "text",
        name: "company",
        label: "Company",
    },
]
