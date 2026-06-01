type Person = {
  readonly id: number,
  readonly name: string,
  birth_year: number,
  death_year?: number,
  biography: string,
  image: string
}

const ActressNationalityArray = [
  'American',
  'British',
  'Australian',
  'Israeli-American',
  'South African',
  'French',
  'Indian',
  'Israeli',
  'Spanish',
  'South Korean',
  'Chinese'
]

type ActressNationality = 'American' | 'British' | 'Australian' |
  'Israeli-American' | 'South African' | 'French' |
  'Indian' | 'Israeli' | 'Spanish' | 'South Korean' |
  'Chinese'

type Actress = Person & {
  most_famous_movies: [string, string, string],
  awards: string,
  nationality: ActressNationality
}

const urlApi: string = `http://localhost:3333`

function isActress(dati: unknown): dati is Actress {
  return (
    typeof dati === 'object' && dati !== null &&
    'id' in dati && typeof dati.id === 'number' &&
    'name' in dati && typeof dati.name === 'string' &&
    'birth_year' in dati && typeof dati.birth_year === 'number' &&
    'death_year' in dati && typeof dati.death_year === 'number' &&
    'biography' in dati && typeof dati.biography === 'string' &&
    'image' in dati && typeof dati.image === 'string' &&
    'most_famous_movies' in dati &&
    dati.most_famous_movies instanceof Array &&
    dati.most_famous_movies.length === 3 &&
    dati.most_famous_movies.every(m => typeof m === 'string') &&
    'awards' in dati && typeof dati.awards === 'string' &&
    'nationality' in dati &&
    typeof dati.nationality === 'string' &&
    ActressNationalityArray.includes(dati.nationality)
  )
}

async function getActress(id: number): Promise<Actress | null> {
  try {
    const response = await fetch(`${urlApi}/actresses/${id}`)
    if (!response.ok) {
      throw new Error(`${response.status}, ${response.statusText}`)
    }
    const dati: unknown = await response.json()
    if (!isActress(dati)) {
      throw new Error('Formato non valido')
    }
    return dati
  } catch (error) {
    if (error instanceof Error) {
      console.error(error.message)
    } else {
      console.error('Errore sconosciuto')
    }
    return null
  }
}



async function getAllActresses(): Promise<Actress[]> {
  try {
    const response = await fetch(`${urlApi}/actresses`)
    if (!response.ok) {
      throw new Error(`${response.status}, ${response.statusText}`)
    }
    const dati: unknown = await response.json()
    if (!(dati instanceof Array)) {
      throw new Error('Formato non valido')
    }
    const actresses: Actress[] = dati.filter(isActress)
    return actresses
  } catch (error) {
    if (error instanceof Error) {
      console.error(error.message)
    } else {
      console.error('Errore sconosciuto')
    }
    return []
  }
}

async function getActresses(ids: number[]): Promise<(Actress | null)[]> {
  try {
    const promises = ids.map(id => getActress(id))
    return await Promise.all(promises)
  } catch (error) {
    if (error instanceof Error) {
      console.error(error.message)
    } else {
      console.error('Errore sconosciuto')
    }
    return []
  }
} 