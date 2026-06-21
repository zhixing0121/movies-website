export interface Movie {
  title: string
  director: {
    name: string
    region: string
  }
  year: number
  genre: string[]
  rating: number
  duration: number
  region: string[]
  summary: string
}
