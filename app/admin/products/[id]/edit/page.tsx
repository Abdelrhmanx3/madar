import {
    fetchAdminProductDetails,
    updateImageProductAction,
    updateProductAction,
} from "@/utils/action";
import FormContainer from "@/components/form/FormContainer";
import FormInput from "@/components/form/FormInput";
import PriceInput from "@/components/form/PriceInput";
import TextAreaInput from "@/components/form/TextAreaInput";
import { SubmitButton } from "@/components/form/Buttons";
import CheckboxInput from "@/components/form/CheckboxInput";
import ImageInputContainer from "@/components/form/ImageInputContainer";
async function EditProductPage({
    params,
}: {
    params: Promise<{ id: string }>;
}) {
    const { id } = await params;
    const product = await fetchAdminProductDetails(id);
    const { name, company, description, feature, price } = product;
    return (
        <section>
            <h1 className="text-2xl font-semibold mb-8 capitalize">
                update product
            </h1>
            <div className="border p-8 rounded-md">
                <ImageInputContainer
                    action={updateImageProductAction}
                    name={name}
                    image={product.image}
                    text="Update Image"
                >
                    <input type="hidden" name="id" value={id} />
                    <input type="hidden" name="url" value={product.image} />
                </ImageInputContainer>
                {/* Image Input Container */}
                <FormContainer action={updateProductAction}>
                    <div className="grid gap-4 md:grid-cols-2 my-4">
                        <input type="hidden" name="id" value={id} />
                        <FormInput
                            type="text"
                            name="name"
                            label="product name"
                            defualtValue={name}
                        />
                        <FormInput
                            type="text"
                            name="company"
                            label="company"
                            defualtValue={company}
                        />

                        <PriceInput key={price} defaultValue={price} />
                    </div>
                    <TextAreaInput
                        name="description"
                        labelText="product description"
                        defaultValue={description}
                    />
                    <div className="mt-6">
                        <CheckboxInput
                            key={String(feature)}
                            name="feature"
                            label="feature"
                            defaultChecked={feature}
                        />
                    </div>
                    <SubmitButton text="update product" className="mt-8" />
                </FormContainer>
            </div>
        </section>
    );
}
export default EditProductPage;
