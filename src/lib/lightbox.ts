import { createContext, useContext } from 'react'
import type { Photo } from '../data/gallery'

export type OpenLightbox = (photos: Photo[], index?: number) => void

export const LightboxContext = createContext<OpenLightbox>(() => {})

/** `const open = useLightbox(); open(photos, 2)` shows photo 3 of the set. */
export const useLightbox = () => useContext(LightboxContext)
