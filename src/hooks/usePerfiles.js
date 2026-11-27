import { useContext } from 'react'
import { ProfileContext } from '../context/profileContext.js'

export function usePerfiles() {
  return useContext(ProfileContext)
}
