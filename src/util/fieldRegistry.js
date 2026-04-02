import CheckboxField from "@/component/fields/CheckboxField";
import FileField from "@/component/fields/FileField";
import InputField from "@/component/fields/InputField";
import RadioField from "@/component/fields/RadioField";
import SelectField from "@/component/fields/SelectField";
import TextAreaField from "@/component/fields/TextAreaField";

export const fieldRegistry = {
  text: InputField,
  email: InputField,
  password: InputField,
  number: InputField,
  date: InputField,
  textarea: TextAreaField,
  select: SelectField,
  radio: RadioField,
  checkbox: CheckboxField,
  file: FileField,
};
