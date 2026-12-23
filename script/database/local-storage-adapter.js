const sharedMemoryStorage = new Map();

let cachedLocalStorageSupport = null;

function createLocalStorageAdapter() {
  let key = null;

  const useLocalStorage = isLocalStorageAvailable();

  // use to start the adapter
  function init(storageKey) {
    if (!isNonEmptyString(storageKey)) {
      throw new TypeError(
        `storageKey must be a non-empty string! Received: ${storageKey}`,
      );
    }

    if (key !== null) {
      throw new Error(
        `init() has already been invoked somewhere and is already using key: ${key}`,
      );
    }

    const normalizedKey = storageKey.trim();

    key = normalizedKey;
  }

  function getItem() {
    if (key === null) {
      throw new Error(
        `Calling localStorageAdapter method requires you to invoke init() first and pass the storageKey`,
      );
    }

    try {
      const rawData = useLocalStorage
        ? localStorage.getItem(key)
        : (sharedMemoryStorage.get(key) ?? null);

      if (rawData === null) {
        return [];
      }

      const parsedData = JSON.parse(rawData);

      return Array.isArray(parsedData) ? parsedData : [];
    } catch (error) {
      console.log(`Failed to parse local storage key "${key}":`, error);

      return [];
    }
  }

  function setItem(data) {
    if (key === null) {
      throw new Error(
        `Calling localStorageAdapter method requires you to invoke init() first and pass the storageKey`,
      );
    }

    if (!Array.isArray(data) || data.length === 0) {
      throw new Error(
        `data must be a non-empty array! Received: ${JSON.stringify(data)}`,
      );
    }

    try {
      const serializedData = JSON.stringify(data);

      if (useLocalStorage) {
        localStorage.setItem(key, serializedData);
      } else {
        sharedMemoryStorage.set(key, serializedData);
      }

      return true;
    } catch (error) {
      console.log(`Failed to save to local storage key "${key}":`, error);

      return false;
    }
  }

  function removeItem() {
    if (key === null) {
      throw new Error(
        `Calling localStorageAdapter method requires you to invoke init() first and pass the storageKey`,
      );
    }

    try {
      if (useLocalStorage) {
        localStorage.removeItem(key);
      } else {
        sharedMemoryStorage.delete(key);
      }

      return true;
    } catch (error) {
      console.log(`Failed to remove local storage key "${key}":`, error);

      return false;
    }
  }

  return { init, setItem, getItem, removeItem };
}

function isLocalStorageAvailable() {
  if (cachedLocalStorageSupport !== null) {
    return cachedLocalStorageSupport;
  }

  try {
    const testKey = "__storage_test__";

    window.localStorage.setItem(testKey, testKey);
    window.localStorage.removeItem(testKey);

    cachedLocalStorageSupport = true;
  } catch (error) {
    console.log(
      `Local Storage is not supported! Using Map() as a fallback`,
      error,
    );

    cachedLocalStorageSupport = false;
  }

  return cachedLocalStorageSupport;
}

function isNonEmptyString(value) {
  return typeof value === "string" && value.trim() !== "";
}

const localStorageAdapter = createLocalStorageAdapter();

export default localStorageAdapter;
