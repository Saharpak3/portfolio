import { create } from 'zustand'
import type { CityCode } from './flights'
import type { Language } from './i18n'

type Class = 'economy' | 'business'
type FlightState = {
  language: Language
  destination: CityCode | null
  lite: boolean
  silent: boolean
  cabinClass: Class
  setLanguage: (language: Language) => void
  select: (destination: CityCode | null) => void
  setLite: (lite: boolean) => void
  toggleSound: () => void
  setClass: (cabinClass: Class) => void
}
export const useFlight = create<FlightState>(set => ({
  language:'fa', destination:null, lite:false, silent:true, cabinClass:'business',
  setLanguage:language=>set({language}), select:destination=>set({destination}),
  setLite:lite=>set({lite}), toggleSound:()=>set(state=>({silent:!state.silent})),
  setClass:cabinClass=>set({cabinClass}),
}))
