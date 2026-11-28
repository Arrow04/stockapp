'use client'

import { useEffect, useState } from 'react'
import { AppUser, getUsers, USERS_CHANGED_EVENT } from '@/lib/users'

export function useUsers() {
  // Start empty on both server and client to avoid hydration mismatch;
  // localStorage is only available (and only differs) in the browser.
  const [users, setUsers] = useState<AppUser[]>([])
  const [loaded, setLoaded] = useState(false)

  useEffect(() => {
    const refresh = () => { setUsers(getUsers()); setLoaded(true) }
    refresh()
    window.addEventListener(USERS_CHANGED_EVENT, refresh)
    window.addEventListener('storage', refresh)
    return () => {
      window.removeEventListener(USERS_CHANGED_EVENT, refresh)
      window.removeEventListener('storage', refresh)
    }
  }, [])

  return { users, loaded }
}