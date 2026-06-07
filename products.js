// DATOS DE PRODUCTOS (centralizados)
const products = [
    {
        id: 1,
        name: 'Tanque 1000L',
        category: 'tanques',
        price: '$450.000',
        description: 'Cemento reforzado, ideal para hogares y pequeñas fincas',
        fullDescription: 'Tanque de almacenamiento de agua con capacidad de 1000 litros, fabricado en cemento reforzado con malla electrosoldada. Perfecta para viviendas de hasta 5 personas.',
        specs: ['1000 litros de capacidad', 'Cemento reforzado', 'Compatible con sistemas de riego', 'Peso aproximado: 450 kg', 'Garantía: 2 años'],
        icon: '🛢️',
        isSale: true
    },
    {
        id: 2,
        name: 'Tanque 2000L',
        category: 'tanques',
        price: '$850.000',
        description: 'Gran capacidad para fincas y proyectos comerciales',
        fullDescription: 'Tanque de gran capacidad con 2000 litros, ideal para fincas, conjuntos residenciales y proyectos comerciales. Fabricado con cemento de alta resistencia.',
        specs: ['2000 litros de capacidad', 'Reforzado con malla electrosoldada', 'Resistencia a sobrepresión', 'Peso aproximado: 850 kg', 'Garantía: 3 años'],
        icon: '🛢️'
    },
    {
        id: 3,
        name: 'Tubería 8\"',
        category: 'tuberias',
        price: '$35.000/metro',
        description: 'Tuberías de cemento reforzado de alta calidad',
        fullDescription: 'Tuberías de cemento reforzado de 8 pulgadas de diámetro. Ideal para sistemas de drenaje, alcantarillado y conducción de agua. Longitud estándar de 1 metro.',
        specs: ['Diámetro: 8 pulgadas', 'Longitud: 1 metro', 'Cemento reforzado', 'Presión de trabajo: hasta 6 kg/cm²', 'Densidad uniforme'],
        icon: '🔧'
    },
    {
        id: 4,
        name: 'Tubería 6\"',
        category: 'tuberias',
        price: '$25.000/metro',
        description: 'Tubería mediana para sistemas residenciales',
        fullDescription: 'Tubería de 6 pulgadas de diámetro, perfecta para instalaciones residenciales y pequeños proyectos. Fabricada con cemento de alta calidad.',
        specs: ['Diámetro: 6 pulgadas', 'Longitud: 1 metro', 'Apropiada para sistemas residenciales', 'Presión de trabajo: hasta 5 kg/cm²', 'Material: Cemento reforzado'],
        icon: '🔧'
    },
    {
        id: 5,
        name: 'Tubería 10\"',
        category: 'tuberias',
        price: '$45.000/metro',
        description: 'Tubería grande para grandes proyectos',
        fullDescription: 'Tubería de gran diámetro de 10 pulgadas para proyectos de envergadura como alcantarillados municipales y sistemas de drenaje agrícola.',
        specs: ['Diámetro: 10 pulgadas', 'Longitud: 1 metro', 'Para proyectos comerciales', 'Presión de trabajo: hasta 7 kg/cm²', 'Resistencia alta a cargas'],
        icon: '🔧'
    },
    {
        id: 6,
        name: 'Tanque 500L',
        category: 'tanques',
        price: '$250.000',
        description: 'Tanque compacto para apartamentos y pequeñas viviendas',
        fullDescription: 'Tanque de 500 litros ideal para apartamentos y viviendas pequeñas. Ocupa menos espacio pero mantiene toda la calidad de nuestros productos.',
        specs: ['500 litros de capacidad', 'Tamaño compacto', 'Fácil instalación', 'Peso aproximado: 280 kg', 'Garantía: 2 años'],
        icon: '🛢️'
    },
    {
        id: 7,
        name: 'Tubería 4\"',
        category: 'tuberias',
        price: '$15.000/metro',
        description: 'Tubería pequeña para instalaciones internas',
        fullDescription: 'Tubería de 4 pulgadas, ideal para instalaciones internas de viviendas y conexiones secundarias. Ligera y fácil de instalar.',
        specs: ['Diámetro: 4 pulgadas', 'Longitud: 1 metro', 'Ligera (80 kg/metro)', 'Presión de trabajo: hasta 4 kg/cm²', 'Fácil de transportar'],
        icon: '🔧'
    },
    {
        id: 8,
        name: 'Tanque 3000L',
        category: 'tanques',
        price: '$1.200.000',
        description: 'Tanque industrial para proyectos grandes',
        fullDescription: 'Tanque de capacidad industrial con 3000 litros. Diseñado para proyectos comerciales y conjuntos residenciales de gran escala.',
        specs: ['3000 litros de capacidad', 'Resistencia de clase industrial', 'Refuerzos adicionales', 'Peso aproximado: 1200 kg', 'Garantía: 5 años'],
        icon: '🛢️'
    },
    {
        id: 9,
        name: 'Tubería 12\"',
        category: 'tuberias',
        price: '$55.000/metro',
        description: 'Tubería profesional para proyectos de ingeniería',
        fullDescription: 'Tubería de 12 pulgadas, la más grande de nuestra línea. Diseñada para proyectos de ingeniería civil y sistemas de drenaje municipales.',
        specs: ['Diámetro: 12 pulgadas', 'Longitud: 1 metro', 'Certificada para proyectos públicos', 'Presión de trabajo: hasta 8 kg/cm²', 'Peso: 350 kg'],
        icon: '🔧'
    }
];

// Export for older browsers is not required; pages include this file before script.js
