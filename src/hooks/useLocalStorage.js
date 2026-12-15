import { useEffect, useState } from 'react'

function readStoredValue(key, initialValue) {
  if (typeof window === 'undefined') {
    return initialValue
  }

  try {
    const raw = window.localStorage.getItem(key)
    if (raw === null) {
      return initialValue
    }
    return JSON.parse(raw)
  } catch {
    return initialValue
  }
}

export function useLocalStorage(key, initialValue) {
  const [value, setValue] = useState(() => readStoredValue(key, initialValue))

  useEffect(() => {
    try {
      window.localStorage.setItem(key, JSON.stringify(value))
    } catch {
      // Ignore storage quota or private-browsing write errors
    }
  }, [key, value])

  return [value, setValue]
}
