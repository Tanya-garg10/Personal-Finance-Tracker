'use client'

import { useEffect, useState } from 'react'

export default function Page() {
  const [isLoaded, setIsLoaded] = useState(false)

  useEffect(() => {
    setIsLoaded(true)
  }, [])

  if (!isLoaded) {
    return <div>Loading...</div>
  }

  return (
    <iframe
      src="/index.html"
      style={{
        width: '100%',
        height: '100vh',
        border: 'none',
      }}
      title="Personal Finance Tracker"
    />
  )
}
