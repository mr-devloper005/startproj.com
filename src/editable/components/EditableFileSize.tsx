'use client'

import { useEffect, useState } from 'react'

const formatBytes = (bytes: number) => {
  if (!Number.isFinite(bytes) || bytes < 1) return ''
  const units = ['B', 'KB', 'MB', 'GB']
  const index = Math.min(Math.floor(Math.log(bytes) / Math.log(1024)), units.length - 1)
  const value = bytes / 1024 ** index
  return `${value >= 10 || index === 0 ? value.toFixed(0) : value.toFixed(1)} ${units[index]}`
}

export function EditableFileSize({ url, fallback = 'Unavailable', className }: { url?: string; fallback?: string; className?: string }) {
  const [value, setValue] = useState(fallback)
  useEffect(() => {
    if (!url) return
    let live = true
    const update = (bytes: number) => {
      const formatted = formatBytes(bytes)
      if (live && formatted) setValue(formatted)
      return Boolean(formatted)
    }
    const resolveSize = async () => {
      try {
        const head = await fetch(url, { method: 'HEAD' })
        if (update(Number(head.headers.get('content-length')))) return
      } catch { /* Try a range response below. */ }
      try {
        const range = await fetch(url, { headers: { Range: 'bytes=0-0' } })
        const total = range.headers.get('content-range')?.match(/\/(\d+)$/)?.[1]
        if (update(Number(total || range.headers.get('content-length')))) return
      } catch { /* Downloading the blob is the final same-origin fallback. */ }
      try {
        const file = await fetch(url).then((response) => response.blob())
        update(file.size)
      } catch { /* Keep the explicit fallback when the file host blocks CORS. */ }
    }
    void resolveSize()
    return () => { live = false }
  }, [url])
  return <span className={className}>{value}</span>
}
