/**
 * Base de datos simulada de películas.
 * Contiene información de cartelera,
 * cines disponibles y horarios.
 */

const peliculas = [
    {
        id: 1,
        titulo: "The Batman",
        img: "https://m.media-amazon.com/images/M/MV5BMmU5NGJlMzAtMGNmOC00YjJjLTgyMzUtNjAyYmE4Njg5YWMyXkEyXkFqcGc@._V1_.jpg", 
        cines: [
            { nombre: "Cinemark", localidad: "Moreno", horarios: ["15:00", "18:00", "21:00"] },
            { nombre: "Cinemark", localidad: "Palermo", horarios: ["17:00", "20:00"] }
        ]
    },
    {
        id: 2,
        titulo: "Se7en",
        img: "https://pics.filmaffinity.com/seven_se7en-734875211-large.jpg",
        cines: [
            { nombre: "Cinemark", localidad: "Moreno", horarios: ["14:30", "16:45", "19:00"] },
            { nombre: "Showcase", localidad: "Haedo", horarios: ["22:00"] }
        ]
    },
    {
        id: 3,
        titulo: "Michael",
        img: "https://sacnkprodarcms.blob.core.windows.net/content/posters/HO00011674.jpg",
        cines: [
            { nombre: "Cinemark", localidad: "Abasto", horarios: ["12:20", "13:30", "14:20", "15:50", "17:40"]},
            { nombre: "Cinemark", localidad: "Morón", horarios: ["12:20", "13:30", "14:20", "15:50", "17:40"]},
        ]
    }
];