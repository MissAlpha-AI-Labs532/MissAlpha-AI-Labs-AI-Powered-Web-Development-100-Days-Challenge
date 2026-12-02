
import { useState, useEffect } from "react";

function useLocalStorage(key, initialValue) {
  const [value, setValue] = useState(() => {
    try {
      const savedData = localStorage.getItem(key);
      return savedData !== null
        ? JSON.parse(savedData)
        : initialValue;
    } catch (error) {
      console.error("Error reading LocalStorage:", error);
      return initialValue;
    }
  });

  useEffect(() => {
    localStorage.setItem(key, JSON.stringify(value));
  }, [key, value]);

  return [value, setValue];
}

export default useLocalStorage;
