import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select";

export enum Mode {
    SingleProduct = "singleProduct",
    CartItem = "cartItem",
}

type SelectProductAmountProps = {
    mode: Mode.SingleProduct;
    amount: number;
    setAmount: (value: number) => void;
};

type SelectCartItemAmountProps = {
    mode: Mode.CartItem;
    amount: number;
    setAmount: (value: number) => Promise<void>;
    isLoading: boolean;
};

function SelectProductAmount(
    props: SelectCartItemAmountProps | SelectProductAmountProps,
) {
    const { mode, amount, setAmount } = props;
    const isCartItems = mode === Mode.CartItem;
    return (
        <>
            <h4 className="mb-2">Amount:</h4>
            <Select
                value={amount.toString()}
                onValueChange={(value) => setAmount(Number(value))}
                disabled={isCartItems ? props.isLoading : false}
            >
                <SelectTrigger className={isCartItems ? "w-[100px]" : "w-[150px]"}>
                    <SelectValue placeholder={amount} />
                </SelectTrigger>
                <SelectContent>
                    {Array.from(
                        { length: isCartItems ? amount + 10 : 10 },
                        (_, index) => {
                            const selectValue = (index + 1).toString();
                            return (
                                <SelectItem key={selectValue} value={selectValue}>
                                    {selectValue}
                                </SelectItem>
                            );
                        },
                    )}
                </SelectContent>
            </Select>
        </>
    );
}
export default SelectProductAmount;