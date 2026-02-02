import { useEffect, useState } from "react";
export default function useLocalStorage(keyName, initialValue) {
  const [itemArray, setItemArray] = useState(() => {
      const storedItems = localStorage.getItem(keyName);
      return storedItems ? JSON.parse(storedItems) : initialValue;
  })

  useEffect(() => {
    localStorage.setItem(keyName, JSON.stringify(itemArray));
  }, [keyName, itemArray]); 

  
  return [itemArray, setItemArray];
}

