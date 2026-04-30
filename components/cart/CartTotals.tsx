import { Card, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { formatCurrency } from "@/utils/format";
import { createOrderAction } from "@/utils/action";
import FormContainer from "../form/FormContainer";
import { SubmitButton } from "../form/Buttons";
import { Cart } from "@prisma/client";

function CartTotals({ cart }: { cart: Cart }) {
    const { tax, shipping, orderTotal, cartTotal } = cart;
    return (
        <div>
            <Card className="p-8">
                <CartTotalRow label="SubTotal" amount={cartTotal} />
                <CartTotalRow label="Shipping " amount={shipping} />
                <CartTotalRow label="Taxes" amount={tax} />
            </Card>
            <CardTitle className="my-8">
                <CartTotalRow label="Order Total " amount={orderTotal} lastRow />
            </CardTitle>
            <FormContainer action={createOrderAction}>
                <SubmitButton text="Place Order" className="w-full p-5 font-bold cursor-pointer" />
            </FormContainer>
        </div>
    );
}

function CartTotalRow({
    label,
    amount,
    lastRow,
}: {
    label: string;
    amount: number;
    lastRow?: boolean;
}) {
    return (
        <>
            <p className="flex justify-between text-sm">
                <span>{label}</span>
                <span>{formatCurrency(amount)}</span>
            </p>
            {lastRow ? null : <Separator className={"my-2"} />}
        </>
    );
}

export default CartTotals;
