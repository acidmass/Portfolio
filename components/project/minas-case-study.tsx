'use client'

import Image from 'next/image'
import { useEffect, useRef } from 'react'
import { useLanguage } from '@/components/language-provider'
import sizes from './minas-media.json'
import { enableDeviceMotion } from './minas-motion'
import './minas.css'

type Shot = keyof typeof sizes
type Pair = [string, string]
type Chapter = { tone?: 'green' | 'pink'; label: Pair; title: Pair; body: Pair; plate?: "type-specimen" | "screen-flow"; shots: Shot[] }

const chapters: Chapter[] = [
  {
    tone: 'green', label: ['El encargo', 'The brief'],
    title: ['Once días en La Unión.', 'Eleven days in La Unión.'],
    body: ['Para la 64.ª edición del Festival Internacional del Cante de las Minas diseñé un programa interactivo como proyecto académico de Gráfica Interactiva. Me encargué del diseño UI/UX, la dirección de arte, la identidad visual y el desarrollo conceptual. La propuesta de 2025 replantea el programa en PDF como una publicación interactiva: una persona que ya está en el festival puede entrar directamente por el dato que conoce. En la portada dejé dos entradas: Artistas para quien busca un nombre y Calendario para quien ya sabe cuándo irá.', 'For the 64th Festival Internacional del Cante de las Minas, I designed an interactive programme as an academic project in interactive graphic design. My role covered UI/UX design, art direction, visual identity and concept development. This 2025 proposal reimagines the PDF programme as an interactive publication: someone already at the festival can start with the information they have. I gave the homepage two entry points: Artists for someone looking for a name, and Calendar for someone who already knows when they can attend.'],
    shots: ['mobile-home', 'menu'],
  },
  {
    label: ['Investigación y estructura', 'Research and structure'],
    title: ['Del cartel al programa.', 'From poster to programme.'],
    body: ['Estudié cómo festivales como Inverfest, Actual y MIRA presentan su identidad y cómo otros sitios organizan la navegación. En los wireframes separé dos tareas que el cartel reúne en una sola superficie: explorar el festival y consultar un dato concreto. El menú conecta calendario, artistas, ficha y sedes.', 'I studied how festivals including Inverfest, Actual and MIRA present their identities, alongside examples of web navigation. In the wireframes I separated two tasks that share a single surface on a poster: exploring the festival and looking up a specific detail. The menu connects the calendar, artists, details and venues.'],
    shots: ['wire-home', 'mobile-wire-home'],
  },
  {
    label: ['Sistema visual', 'Visual system'],
    title: ['Los colores del cartel pasan a la pantalla.', 'From festival poster to screen.'],
    body: ['Tomé el verde y el rosa del cartel original. En la portada, las dos tintas separan el nombre del festival y el fondo. En las páginas interiores se funden en un degradado vertical: el verde abre el directorio y el rosa acompaña la llegada a los eventos destacados. Sobre ese fondo, el blanco reúne nombres, fechas y ubicaciones. Miguer Sans Regular da forma a títulos y categorías; Gantari permite variar el peso y la cursiva para distinguir la información de consulta.', 'I took green and pink from the original festival poster. On the cover, the two colours separate the festival name from the background. Inside, they merge into a vertical gradient: green opens the directory and pink marks the featured events further down. White carries names, dates and locations. Miguer Sans Regular shapes the headings and categories. Gantari offers changes in weight and italics for the programme details.'],
    shots: [], plate: 'type-specimen',
  },
  {
    label: ['Flujo de navegación', 'Navigation flow'],
    title: ['Una entrada por fecha, otra por artista.', 'Start with a date or an artist.'],
    body: ['Desde la portada, Calendario lleva de un día a sus eventos, horarios y ubicaciones, con acceso a entradas para los espectáculos de pago. Artistas parte de una disciplina y conduce a la ficha individual, que reúne biografía, trayectoria y actuaciones. Sedes ofrece otro recorrido: elegir un espacio, localizarlo y consultar qué se programa allí. El menú inferior da acceso directo a las secciones en cualquier punto. Dentro de cada pantalla, los módulos se suceden en un desplazamiento vertical pensado para el móvil.', 'From the homepage, Calendar leads from a day to its events, times and locations, with a ticket link for paid performances. Artists starts with a discipline and leads to a profile with a biography, career and performances. Venues provides another route: choose a space, locate it and see what is on there. The bottom menu provides a shortcut to the sections throughout. Within each screen, modules follow one another in a vertical reading sequence designed for mobile.'],
    shots: [], plate: 'screen-flow',
  },
  {
    tone: 'pink', label: ['Calendario', 'Calendar'],
    title: ['¿Qué hay el miércoles?', 'What’s on Wednesday?'],
    body: ['El 30 de julio permite seguir una decisión desde el boceto hasta el diseño final. En móvil, el día seleccionado precede a una lista vertical. En escritorio se ven las once fechas y los seis eventos de esa jornada en tres columnas. Cada bloque reúne la actividad y su sede, con la hora destacada cuando está disponible.', 'July 30 traces one decision from sketch to final design. On mobile, the selected day leads into a vertical list. Desktop shows all eleven dates and the six events for that day in three columns. Each entry pairs the activity with its venue and highlights the time when available.'],
    shots: ['calendar', 'mobile-calendar', 'wire-calendar', 'mobile-wire-calendar'],
  },
  {
    tone: 'green', label: ['Directorio', 'Directory'],
    title: ['Encontrar una voz.', 'Finding a voice.'],
    body: ['El directorio agrupa a los artistas por cante, guitarra, baile e instrumentistas. En escritorio, la categoría y los nombres comparten una vista. En móvil, «Cante» introduce la lista de 19 artistas y el recuento anticipa su extensión.', 'The directory groups performers by singing, guitar, dance and instrumental performance. On desktop, categories and names sit alongside one another. On mobile, the singing category introduces a list of 19 artists, with a count before the first name.'],
    shots: ['artists', 'mobile-artists', 'wire-artists', 'mobile-wire-artists'],
  },
  {
    label: ['Identidad y ficha', 'Identity and artist details'],
    title: ['Sara Baras, en escena.', 'Sara Baras, on stage.'],
    body: ['La fotografía en blanco y negro abre la ficha de Sara Baras. Antes de la biografía aparecen la fecha, la sede y el acceso a entradas. En móvil, esos datos se leen en una columna bajo la imagen.', 'A black-and-white stage photograph opens Sara Baras’s profile. The date, venue and ticket action precede the biography. On mobile they form a single column below the image.'],
    shots: ['profile', 'mobile-profile', 'wire-profile', 'mobile-wire-profile'],
  },
  {
    tone: 'pink', label: ['Sedes', 'Venues'],
    title: ['El festival también es la ciudad.', 'The city is part of the festival.'],
    body: ['El Mercado Público, la Casa del Piñón y el Museo Minero tienen un lugar propio en el programa. Cada sede combina una fotografía reconocible con tres opciones: conocer el espacio, situarlo en el mapa y consultar sus eventos. En escritorio, imagen y acciones se leen en paralelo. En móvil, cada sede ocupa su propio tramo del recorrido.', 'The Mercado Público, Casa del Piñón and Museo Minero each have a place in the programme. A photograph identifies each venue alongside three options: read about the space, locate it on a map and explore its events. Desktop pairs images with actions side by side. On mobile, each venue occupies its own stretch of the page.'],
    shots: ['venues', 'mobile-venues', 'wire-venues', 'mobile-wire-venues'],
  },
  {
    tone: 'green', label: ['Resultado y reflexión', 'Outcome and reflection'],
    title: ['Del escenario al bolsillo.', 'From stage to pocket.'],
    body: ['El resultado es un prototipo de Figma para móvil y escritorio. Al comparar ambos formatos, la decisión más importante fue qué información mantener junta: día y eventos en el calendario, categoría y nombres en el directorio, espacio y mapa en las sedes. Esa relación da continuidad al programa incluso cuando cambia la composición.', 'The outcome is a Figma prototype for mobile and desktop. Comparing the formats brought one decision into focus: which information should stay together. Days belong with events, categories with names, and venues with maps. Those relationships carry the programme across screen sizes even as the layouts change.'],
    shots: [],
  },
]

const views: Record<string, Pair> = {
  home: ['Portada', 'Homepage'], calendar: ['Calendario', 'Calendar'], artists: ['Directorio de artistas', 'Artist directory'],
  profile: ['Ficha de Sara Baras', 'Sara Baras profile'], venues: ['Sedes', 'Venues'], menu: ['Menú', 'Menu'],
}

export function MinasCaseStudy() {
  const { language } = useLanguage()
  const t = (pair: Pair) => pair[language === 'en' ? 1 : 0]
  const stack = useRef<HTMLDivElement>(null)
  useEffect(() => {
    const observer = new ResizeObserver(entries => {
      for (const { target } of entries) {
        const panel = target as HTMLElement
        panel.style.setProperty('--panel-height', panel.offsetHeight + 'px')
      }
    })
    stack.current?.querySelectorAll('section').forEach(panel => observer.observe(panel))
    const stopMotion = stack.current && enableDeviceMotion(stack.current)
    return () => { observer.disconnect(); stopMotion?.() }
  }, [])

  function figure(shot: Shot) {
    const mobile = shot.startsWith('mobile-')
    const wire = shot.includes('wire-')
    const view = shot.replace('mobile-', '').replace('wire-', '')
    const caption = [wire ? 'Wireframe' : t(['Diseño final', 'Final design']), t(views[view]), mobile ? t(['móvil', 'mobile']) : t(['escritorio', 'desktop'])].join(' · ')
    const [width, height] = sizes[shot]
    const src = '/projects/cante-de-las-minas/' + shot + '.webp'
    return <figure key={shot} className={mobile ? 'minas-phone' : ''}>
      <a href={src} aria-label={t(['Abrir imagen completa', 'Open full image']) + ' · ' + caption}>
        <Image src={src} alt={caption} width={width} height={height} />
      </a>
      <figcaption>{caption}</figcaption>
    </figure>
  }

  function device(id: Shot, description: Pair) {
    const [width, height] = sizes[id]
    return <Image data-minas-device="" draggable={false} tabIndex={0} aria-describedby="minas-drag-help" className={id} src={'/projects/cante-de-las-minas/' + id + '.webp'}
      alt={t(description)} width={width} height={height} loading={id === 'device-laptop' || id === 'device-home' ? 'eager' : 'lazy'} />
  }

  const devices: Partial<Record<Shot, [Shot, Pair]>> = {
    'mobile-home': ['device-menu', ['Menú del festival en un teléfono', 'Festival menu on a phone']],
    calendar: ['device-calendar', ['Consulta del 30 de julio en móvil', 'July 30 programme on a phone']],
    artists: ['device-artists', ['Directorio de cante en móvil', 'Singing directory on a phone']],
    profile: ['device-profile', ['Ficha de Sara Baras en móvil', 'Sara Baras profile on a phone']],
    venues: ['device-venues', ['Mercado Público y accesos al mapa y eventos', 'Mercado Público with map and event links']],
  }

  return <div className="minas-case" ref={stack}>
    <section className="minas-opening">
      <header><p>{t(['Programa interactivo · La Unión', 'Interactive programme · La Unión'])}</p>
        <h1>Cante de las Minas</h1>
        <p>{t(['64.ª edición', '64th edition'])} <span>30.07 — 09.08.2025</span></p>
      </header>
      <div className="minas-duet">
        {device('device-laptop', ['Portada en portátil', 'Festival homepage on laptop'])}
        {device('device-home', ['Portada en móvil', 'Festival homepage on a phone'])}
      </div>
      <p id="minas-drag-help" className="minas-hint">{t(['Arrastra los dispositivos o muévelos con las teclas de dirección izquierda y derecha.', 'Drag the devices or move them with the left and right arrow keys.'])}</p>
    </section>
    {chapters.map(({label,title,body,shots,plate,tone}) => {
      const visual = devices[shots[0]] ?? (!shots.length && !plate ? ['device-touch', ['Acceso al calendario en móvil', 'Opening the calendar on a phone']] as const : null)
      return <section key={label[0]} className="minas-chapter" data-tone={plate ? 'paper' : tone}>
        <div className={visual ? 'minas-spread' : ''}>
          <div className="minas-prose"><header><p>{t(label)}</p><h2>{t(title)}</h2></header>
            <p className="minas-story">{t(body)}</p>
          </div>
          {visual && <div className="minas-device-plate">{device(visual[0], [visual[1][0], visual[1][1]])}</div>}
        </div>
        {plate === 'type-specimen' && <ul className="minas-swatches">
          {(['#345E2C','#D96B88','#FFFFFF'] as const).map(color => <li key={color} style={{backgroundColor:color,color:color === '#345E2C' ? '#fff' : '#22151b'}}>{color}</li>)}
        </ul>}
        {plate && <figure className="minas-document">
          <a href={'/projects/cante-de-las-minas/' + plate + '.webp'} aria-label={t(['Ampliar la lámina original','Enlarge original project sheet'])}>
            <Image src={'/projects/cante-de-las-minas/' + plate + '.webp'} width={1632} height={plate === 'type-specimen' ? 842 : 1513}
              alt={plate === 'type-specimen' ? t(['Muestras originales de Miguer Sans Regular y Gantari en cinco estilos','Original samples of Miguer Sans Regular and five Gantari styles']) : t(['Diagrama original con portada, calendario, artistas, ficha, sedes y menú','Original flow diagram with homepage, calendar, artists, profile, venues and menu'])} />
          </a>
          <figcaption>{plate === 'type-specimen' ? t(['Gantari · Regular, Medium, SemiBold, Bold y SemiBold Italic','Gantari · Regular, Medium, SemiBold, Bold and SemiBold Italic']) : t(['Recorridos del prototipo · Ampliar el diagrama','Prototype routes · Enlarge diagram'])}</figcaption>
        </figure>}
        {shots.length > 0 && (visual ? <details><summary>{t(['Explorar las pantallas originales', 'Explore the original screens'])}</summary>
          <div className="minas-gallery">{shots.slice(0,2).map(figure)}</div></details> :
          <div className="minas-gallery">{shots.slice(0,2).map(figure)}</div>)}
        {shots.length > 2 && <details><summary>{t(['Ver los wireframes', 'View the wireframes'])}</summary>
          <div className="minas-gallery">{shots.slice(2).map(figure)}</div></details>}
      </section>
    })}
  </div>
}
