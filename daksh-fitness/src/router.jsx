import { useEffect, useState } from 'react'
// Tiny router (no extra dependency). Normal build uses real paths (/supplement-store);
// the shareable preview build (VITE_PREVIEW) uses #supplement-store instead.
const PREVIEW = !!import.meta.env.VITE_PREVIEW
export const STORE = '/supplement-store'
const read = () => PREVIEW ? (window.location.hash === '#supplement-store' ? STORE : '/') : (window.location.pathname.replace(/\/+$/, '') || '/')
export function useRoute() {
  const [p, setP] = useState(read)
  useEffect(() => {
    const f = () => setP(read())
    window.addEventListener('popstate', f); window.addEventListener('hashchange', f)
    return () => { window.removeEventListener('popstate', f); window.removeEventListener('hashchange', f) }
  }, [])
  return p
}
export function navigate(to) {
  if (PREVIEW) window.location.hash = to === '/' ? 'home' : 'supplement-store'
  else { window.history.pushState({}, '', to); window.dispatchEvent(new PopStateEvent('popstate')) }
  window.scrollTo(0, 0)
}
export function Link({ to, children, onClick, ...rest }) {
  const href = PREVIEW ? (to === '/' ? '#home' : '#supplement-store') : to
  return <a href={href} {...rest} onClick={(e) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.button) return
    e.preventDefault(); onClick?.(e); navigate(to)
  }}>{children}</a>
}
