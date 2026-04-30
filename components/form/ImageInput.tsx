import { Label } from "../ui/label";
import { Input } from "../ui/input";

function ImageInput({
    extraLabelClass,
    extraInputClass,
}: {
    extraLabelClass?: string;
    extraInputClass?: string;
}) {
    const name = "image";
    return (
        <div className="mb-2">
            <Label htmlFor={name} className={`capitalize ${extraLabelClass}`}>
                Image
            </Label>
            <Input
                id={name}
                name={name}
                type="file"
                required
                accept="image/*"
                className={`mt-4 ${extraInputClass}`}
            />
        </div>
    );
}
export default ImageInput;
