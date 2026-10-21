import { useEffect, useState } from "react";

const useLocalStorage = (key, initialValue) => {
  const [storedValue, setStoredValue] = useState(() => {
    try {
      const item = window.localStorage.getItem(key);
      return item ? JSON.parse(item) : initialValue;
    } catch (error) {
      console.log(error);
      return initialValue;
    }
  });

  const setValue = (value) => {
    try {
      const valueToStore =
        value instanceof Function ? value(storedValue) : value;

      setStoredValue(valueToStore);
      window.localStorage.setItem(key, JSON.stringify(valueToStore));
    } catch (error) {
      console.log(error);
    }
  };

  return [storedValue, setValue];
};

const useDarkMode = () => {
  const [enabledState, setEnabledState] = useLocalStorage("dark-theme", true);
  const isEnabled = typeof enabledState === "undefined" ? true : enabledState;

  useEffect(() => {
    const className = "dark";
    const rootClass = window.document.documentElement.classList;

    isEnabled ? rootClass.add(className) : rootClass.remove(className);
  }, [isEnabled]);

  const toggleDarkMode = () => {
    setEnabledState((prevMode) => !prevMode);
  };

  return [isEnabled, toggleDarkMode];
};

export default useDarkMode;
