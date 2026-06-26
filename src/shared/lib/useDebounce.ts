import { useEffect, useState } from "react";


export function useDebounce<T>(value: T, delay: number): T {

    const [debounceValue, setDebounceValue] = useState(value)

    useEffect(() => {
        const timer = setTimeout(() => {
            setDebounceValue(value)

            return () => clearTimeout(timer)
        }, delay);
    },[value, delay])

    return debounceValue
} 