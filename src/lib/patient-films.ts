export type PatientFilm = { id: string; duration: number; width: number; height: number; src: string; poster: string; track: string; chapters: { start: number; title: string }[] };

export const patientFilms = {
  "consulta": {
    "id": "consulta",
    "duration": 14.5,
    "width": 864,
    "height": 1080,
    "chapters": [
      {
        "start": 0,
        "title": "Tu motivo de consulta"
      },
      {
        "start": 3.2,
        "title": "La exploración"
      },
      {
        "start": 6,
        "title": "Preparar la atención"
      },
      {
        "start": 8.7,
        "title": "Trabajo clínico, cuando se indica"
      },
      {
        "start": 11.5,
        "title": "Explicar los siguientes pasos"
      }
    ],
    "src": "/media/recorridos-20261126/consulta-dialogo-20261126.mp4",
    "poster": "/media/recorridos-20261126/consulta.webp",
    "track": "/media/recorridos-20261126/consulta-dialogo-20261126.vtt"
  },
  "escaner": {
    "id": "escaner",
    "duration": 12.4,
    "width": 960,
    "height": 720,
    "chapters": [
      {
        "start": 0,
        "title": "El equipo en consulta"
      },
      {
        "start": 2.8,
        "title": "Capturar la superficie dental"
      },
      {
        "start": 6,
        "title": "Un modelo digital real"
      },
      {
        "start": 9.6,
        "title": "Mirarlo juntos desde otros ángulos"
      }
    ],
    "src": "/media/recorridos-20261126/escaner.mp4",
    "poster": "/media/recorridos-20261126/escaner.webp",
    "track": "/media/recorridos-20261126/escaner.vtt"
  },
  "periodoncia": {
    "id": "periodoncia",
    "duration": 11.5,
    "width": 864,
    "height": 1080,
    "chapters": [
      {
        "start": 0,
        "title": "El caso: recesión gingival"
      },
      {
        "start": 2.5,
        "title": "Sandra y el campo de trabajo"
      },
      {
        "start": 5.7,
        "title": "Instrumental y control del campo"
      },
      {
        "start": 8.3,
        "title": "Atención periodontal especializada"
      }
    ],
    "src": "/media/recorridos-20261126/periodoncia-rec709.mp4",
    "poster": "/media/recorridos-20261126/periodoncia.webp",
    "track": "/media/recorridos-20261126/periodoncia.vtt"
  }
} satisfies Record<string, PatientFilm>;
