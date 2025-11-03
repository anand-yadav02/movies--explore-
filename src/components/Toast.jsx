import { useEffect, useState } from 'react'

export default function Toast({ message, duration = 2500 }) {
  const [show, setShow] = useState(Boolean(message))
  useEffect(() => {
    setShow(Boolean(message))
    if(message){
      const t = setTimeout(() => setShow(false), duration)
      return () => clearTimeout(t)
    }
  }, [message, duration])

  if(!show) return null
  return (
    <div className="fixed bottom-5 right-5 bg-black text-white px-4 py-2 rounded shadow">
      {message}
    </div>
  )
}
