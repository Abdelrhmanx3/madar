import { Input } from "@base-ui/react"
import { Label } from "../ui/label"
type FormInputProps= {
  name : string,
  type : string,
  label?:string,
  defualtValue? : string,
  placeholder?: string,
}
function FormInput({name,type, label, defualtValue, placeholder} : FormInputProps) {
  return (
    <div className="mb-2 capitalize">
                        <Label htmlFor={name} className="mb-2"> {label}</Label>
                        <Input
                            id={name}
                            name={name}
                            defaultValue={defualtValue}
                            type={type}
                            placeholder={placeholder}
                            className={'px-1'}
                            required
                        />
                    </div>
  )
}
export default FormInput