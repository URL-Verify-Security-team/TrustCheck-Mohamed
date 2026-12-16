import { useState } from "react";

// Works like useState but the value is also saved in the browser,
// so it is still there after the page is refreshed.
export function useLocalStorage(key, startValue) {
  const [value, setValue] = useState(() => {
    try {
      const saved = localStorage.getItem(key);
      return saved ? JSON.parse(saved) : startValue;
    } catch (error) {
      return startValue;
    }
  });

  function update(newValue) {
    setValue(newValue);
    try {
      localStorage.setItem(key, JSON.stringify(newValue));
    } catch (error) {
      console.log("Could not save to localStorage");
    }
  }

  return [value, update];
}
