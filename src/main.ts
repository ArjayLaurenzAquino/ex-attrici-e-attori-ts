type Person = {
  readonly id: number,
  readonly name: string,
  birth_year: number,
  death_year?: number,
  biography: string,
  image: string
}

type Actress = Person & {
  most_famous_movies: [string, string, string],
  awards: string,
  nationality: 'American' | 'British' | 'Australian' |
  'Israeli-American' | 'South African' | 'French' |
  'Indian' | 'Israeli' | 'Spanish' | 'South Korean' |
  'Chinese'
}

const urlApi: string = `http://localhost:3333`

function isActress(dati: unknown): dati is Actress {
  if (
    dati &&
    typeof dati === 'object' &&
    'id' in dati &&
    typeof dati.id === 'number' &&
    'name' in dati &&
    typeof dati.name === 'string' &&
    'birth_year' in dati &&
    typeof dati.birth_year === 'number' &&
    'death_year' in dati &&
    typeof dati.death_year === 'number' &&
    'biography' in dati &&
    typeof dati.biography === 'string' &&
    'image' in dati &&
    typeof dati.image === 'string' &&
    'most_famous_movies' in dati &&
    dati.most_famous_movies instanceof Array &&
    'awards' in dati &&
    typeof dati.awards === 'string' &&
    'nationality' in dati &&
    typeof dati.nationality === 'string'
  ) {
    return true
  }
  return false
}

async function getActress(id: number): Promise<Actress | null> {
  try {
    const response = await fetch(`${urlApi}/actresses/${id}`)
    if (!response.ok) {
      throw new Error(`${response.status}, ${response.statusText}`)
    }
    const dati: unknown = await response.json()
    if (!isActress) {
      throw new Error('Formato non valido')
    }
  } catch (error) {
    if (error instanceof Error) {
      console.error(error.message)
    } else {
      console.error('Errore sconosciuto')
    }

    return null
  }
}