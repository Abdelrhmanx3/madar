"use client";
import { Input } from "../ui/input";
import { useSearchParams, useRouter } from "next/navigation";
import { useDebouncedCallback } from "use-debounce";
import { useState } from "react";
function NavSearch() {
    const searchParams = useSearchParams();
    const { replace } = useRouter();
    const [search, setSearch] = useState(
        searchParams.get("search")?.toString() || "",
    );
    const handleSubmit = useDebouncedCallback((value : string)=>{
        const params = new URLSearchParams(searchParams)
        if(value){
            params.set('search', value)
        }else {
            params.delete('search')
        }
        replace(`/products?${params}`)
    },300)
    return (
        <Input
            type="search"
            placeholder="search product... "
            className={"max-w-xs dark:bg-muted pl-2"}
            value={search}
            onChange={(e) => {
                setSearch(e.target.value);
                handleSubmit(e.target.value);
            }}
        />
    );
}
export default NavSearch;
// const searchParams = useSearchParams();
//     const { replace } = useRouter();
//     const [search, setSearch] = useState(
//         searchParams.get("search")?.toString() || "",
//     );
//     const handleSubmit = useDebouncedCallback((value : string)=>{
//         const params = new URLSearchParams(searchParams)
//         if(value){
//             params.set('search', value)
//         }
//         else{
//             params.delete('search')
//         }
//         replace(`/products?${params}`)
//     },300)
//     useEffect(()=>{

//         if(!searchParams.get('search')){
//             setSearch('');
//         }
//     },[searchParams])
