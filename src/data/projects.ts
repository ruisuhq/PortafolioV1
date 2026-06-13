import type { Project } from '../types'

export const projects: Project[] = [
    {
        id: 'stardew-crawler',
        title: 'Stardew-Crawler',
        slug: 'stardew-crawler',
        shortDescription: 'Crawler web para extraer y estructurar información de Stardew Valley.',
        longDescription:
            'Proyecto de extracción de datos enfocado en estructurar información útil para consultar guías, recursos y entidades del juego sin depender de navegación manual.',
        evidence: ['Pipeline con Scrapy y BeautifulSoup para recorrer fuentes y normalizar contenido.', 'Salida estructurada para reutilizar datos en consultas y futuras interfaces.', 'Repositorio con foco en parsing robusto y separación de etapas de extracción.'],
        stack: ['Python', 'Scrapy', 'BeautifulSoup'],
        problemSolved: 'Reducir el tiempo de búsqueda manual de información del juego.',
        learnings: ['Parsing robusto', 'Modelado de datos', 'Diseño de pipelines de scraping'],
        repoUrl: 'https://github.com/ruisuhq',
        year: 2023,
        featured: true,
    },
    {
        id: 'pelismanager',
        title: 'PelisManager',
        slug: 'pelismanager',
        shortDescription: 'Aplicación de escritorio en Python con PySide y PostgreSQL.',
        longDescription:
            'Herramienta de gestión para organizar películas con una interfaz de escritorio clara, persistencia relacional y arquitectura modular.',
        evidence: ['Interfaz de escritorio con PySide2 para CRUDs y navegación de catálogo.', 'Persistencia en PostgreSQL para mantener colecciones y metadatos consistentes.', 'Arquitectura modular pensada para aislar UI, lógica y acceso a datos.'],
        stack: ['Python', 'PySide2', 'PostgreSQL'],
        problemSolved: 'Centralizar la gestión de colecciones y metadatos.',
        learnings: ['CRUDs limpios', 'Arquitectura cliente-servidor', 'Persistencia SQL'],
        repoUrl: 'https://github.com/ruisuhq',
        year: 2022,
    },
    {
        id: 'rusource',
        title: 'RuSource',
        slug: 'rusource',
        shortDescription: 'Plataforma de utilidades multimedia desarrollada en Dart.',
        longDescription:
            'Base para utilidades orientadas a contenido multimedia con flujo simple, foco en experiencia de usuario y componentes reutilizables.',
        evidence: ['Base en Flutter/Dart para agrupar utilidades bajo una sola experiencia.', 'Composición por componentes reutilizables para escalar pantallas sin duplicar lógica.', 'Diseño centrado en flujo simple y mantenimiento de pequeñas herramientas.'],
        stack: ['Dart', 'Flutter'],
        problemSolved: 'Agrupar pequeñas herramientas en una sola interfaz mantenible.',
        learnings: ['Estado local', 'Componentización', 'UX en interfaces técnicas'],
        repoUrl: 'https://github.com/ruisuhq',
        year: 2024,
    },
    {
        id: 'sonic-fan-game',
        title: 'Sonic Fan-Game',
        slug: 'sonic-fan-game',
        shortDescription: 'Videojuego 2D en Unity/C# con escenas, audio y lógica de juego.',
        longDescription:
            'Proyecto de juego fan-made con ciclo de juego, transiciones de escena, audio y mecánicas enfocadas en pulir fundamentos de interacción y timing.',
        evidence: ['Prototipo 2D con escenas, audio y lógica de gameplay en Unity.', 'Iteración sobre ritmo, sensación de control y transición entre estados.', 'Ejercicio práctico de eventos, sincronización y estructura de juego.'],
        stack: ['Unity', 'C#'],
        problemSolved: 'Explorar lógica de juego y sistemas interactivos en tiempo real.',
        learnings: ['Estructura por escenas', 'Eventos y audio', 'Estados de gameplay'],
        repoUrl: 'https://github.com/ruisuhq',
        year: 2021,
    },
]
