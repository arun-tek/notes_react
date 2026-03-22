import { useState, useEffect } from "react";

function getLocalStorageValue(key, initialValue) {
  const storedValue = localStorage.getItem(key);
  return storedValue ? JSON.parse(storedValue) : initialValue;
}

export default function useLocalStorage(key, initialValue) {
  const [data, setData] = useState(getLocalStorageValue(key, initialValue));

  useEffect(() => {
    localStorage.setItem(key, JSON.stringify(data));
  }, [data])

  return [data, setData];
}
