import { useEffect, useState } from "react";

export function useFetch(url) {
    const [data, setData] = useState([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);

    useEffect(() => {
        
        const controller = new AbortController();

        async function load() {
            try {
                setLoading(true);


                const response = await fetch(url, {
                signal: controller.signal,
                });

                const data = await response.json();

                setData(data);

            } catch (error) {

                if (error.name !== "AbortError") {
                    
                    setError(error);
                }

            } finally {
                setLoading(false);
            }
        }
        load();

        return () => controller.abort();

    }, [url]);

    return { data, loading, error};


}