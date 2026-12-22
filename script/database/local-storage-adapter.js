// On load - Shared across all adapter instances to mirror window.localStorage
const sharedMemoryStorage = new Map();

// On load - Using null as a third state (the unchecked state)
let cachedLocalStorageSupport = null;

export default function createLocalStorageAdapter(key) {
  if (!isNonEmptyString(key)) {
    throw new TypeError(
      `Local Storage Key must be a non-empty string! Received: ${key}`,
    );
  }

  const normalizedKey = key.trim();

  // On invoke - Initiates the checking (true/false)
  const useLocalStorage = isLocalStorageAvailable();

  // RETRIEVE - return empty array as a fallback value
  function getItem() {
    try {
      // Using nullish coalescing operator on sharedMemoryStorage.get()
      // to return null instead of undefined
      // since ?? operates on the .get() result before assigning it to rawData
      const rawData = useLocalStorage
        ? localStorage.getItem(normalizedKey)
        : (sharedMemoryStorage.get(normalizedKey) ?? null);

      if (rawData === null) {
        return [];
      }

      const parsedData = JSON.parse(rawData);

      return Array.isArray(parsedData) ? parsedData : [];
    } catch (error) {
      console.log(
        `Failed to parse local storage key "${normalizedKey}":`,
        error,
      );

      return [];
    }
  }

  // SAVE - returns boolean (true/false)
  function setItem(data) {
    if (!Array.isArray(data)) {
      return false;
    }

    try {
      const serializedData = JSON.stringify(data);

      if (useLocalStorage) {
        localStorage.setItem(normalizedKey, serializedData);
      } else {
        sharedMemoryStorage.set(normalizedKey, serializedData);
      }

      return true;
    } catch (error) {
      console.log(
        `Failed to save to local storage key "${normalizedKey}":`,
        error,
      );

      return false;
    }
  }

  // DELETE - returns boolean (true/false)
  function removeItem() {
    try {
      if (useLocalStorage) {
        localStorage.removeItem(normalizedKey);
      } else {
        sharedMemoryStorage.delete(normalizedKey);
      }

      return true;
    } catch (error) {
      console.log(
        `Failed to remove local storage key "${normalizedKey}":`,
        error,
      );

      return false;
    }
  }

  return { setItem, getItem, removeItem };
}

function isLocalStorageAvailable() {
  // On call - Guard - immediately check if there is already a cached local storage check in memory
  if (cachedLocalStorageSupport !== null) {
    // return early since a check has already happened somewhere
    // e.g., an existing module has already created an adapter instance
    return cachedLocalStorageSupport;
  }

  // if this is the first time calling this method, do the check
  try {
    const testKey = "__storage_test__";

    window.localStorage.setItem(testKey, testKey);
    window.localStorage.removeItem(testKey);

    // Becomes a boolean true when supported
    cachedLocalStorageSupport = true;
  } catch {
    // Becomes a boolean false if not supported
    cachedLocalStorageSupport = false;
  }

  // returns the mutated cachedLocalStorageSupport in this module
  return cachedLocalStorageSupport;
}

function isNonEmptyString(value) {
  return typeof value === "string" && value.trim() !== "";
}
