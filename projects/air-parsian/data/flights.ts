export const cities = [
  { code:'THR', lat:35.69, lon:51.39, minutes:0, flights:0, temp:22, level:35000, speed:810, heading:0, status:'onTime' },
  { code:'IFN', lat:32.65, lon:51.67, minutes:55, flights:4, temp:25, level:29000, speed:740, heading:176, status:'onTime' },
  { code:'SYZ', lat:29.59, lon:52.58, minutes:75, flights:5, temp:27, level:32000, speed:780, heading:170, status:'boarding' },
  { code:'MHD', lat:36.30, lon:59.61, minutes:85, flights:6, temp:19, level:34000, speed:820, heading:83, status:'onTime' },
  { code:'KIH', lat:26.53, lon:53.98, minutes:105, flights:4, temp:31, level:34000, speed:800, heading:163, status:'onTime' },
  { code:'TBZ', lat:38.08, lon:46.29, minutes:65, flights:3, temp:17, level:30000, speed:750, heading:302, status:'onTime' },
  { code:'IST', lat:41.27, lon:28.75, minutes:190, flights:2, temp:18, level:36000, speed:850, heading:295, status:'onTime' },
  { code:'DXB', lat:25.25, lon:55.36, minutes:135, flights:3, temp:35, level:35000, speed:830, heading:156, status:'delayed' }
] as const
export type CityCode = (typeof cities)[number]['code']
export const hub = cities[0]
export const routes = cities.slice(1)
