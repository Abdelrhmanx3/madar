"use client";

import { actionFunction } from "@/utils/types";
import Image from "next/image";
import { useState } from "react";
import { Button } from "../ui/button";
import FormContainer from "./FormContainer";
import ImageInput from "./ImageInput";
import { SubmitButton } from "./Buttons";
type ImageInputContainerProps = {
    image: string;
    name: string;
    action: actionFunction;
    text: string;
    children?: React.ReactNode;
};
function ImageInputContainer(props: ImageInputContainerProps) {
    const [isUpdatedForm, setIsUpdatedForm] = useState(false);
    const { image, name, text, action } = props;
    return (
        <div className="mb-8">
            <Image
                src={image}
                alt={text}
                priority
                height={200}
                width={200}
                className="rounded h-50 w-50 object-cover mb-4"
            />
            <Button
                variant={"outline"}
                size={"sm"}
                onClick={() => setIsUpdatedForm((prev) => !prev)}
            >
              {text}
            </Button>
              {isUpdatedForm && <div>
                <FormContainer action={action}>
                  {props.children}
                  <ImageInput extraLabelClass="mt-3" extraInputClass="sm:w-50"/>
                  <SubmitButton size="sm" text={text}/>
                </FormContainer>
                </div>}
        </div>
    );
}
export default ImageInputContainer;
