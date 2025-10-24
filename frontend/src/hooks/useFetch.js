// // src/hooks/useFetch.js
// import { useState, useEffect } from 'react';

// export function useFetch(fetcher, deps = []) {
//   const [data, setData] = useState(null);
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState(null);

//   useEffect(() => {
//     setLoading(true);
//     fetcher()
//       .then(setData)
//       .catch(setError)
//       .finally(() => setLoading(false));
//   }, deps);

//   return { data, loading, error };
// }

// src/hooks/useFetch.js
import { useState, useEffect } from 'react';

export function useFetch(fetcher, deps = []) {
  const [data, setData] = useState([]);       // default as []
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    let isMounted = true; // helps avoid state updates on unmounted component
    setLoading(true);
    setError(null);

    fetcher()
      .then((res) => {
        if (isMounted) setData(res || []); // fallback to [] if null
      })
      .catch((err) => {
        if (isMounted) {
          console.error('Fetch error:', err);
          setError(err);
          setData([]); // safely reset to []
        }
      })
      .finally(() => {
        if (isMounted) setLoading(false);
      });

    return () => { isMounted = false; };
  }, deps); // refetch only when deps change

  return { data, loading, error };
}