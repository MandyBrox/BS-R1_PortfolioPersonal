# Portfolio personal - Claudia Tenerife

Portfolio personal inventado desarrollado con React y Bootstrap para mostrar
el perfil profesional de Claudia Tenerife como diseñadora gráfica, sus habilidades
y algunos de sus proyectos.

## Tecnologías utilizadas

- React
- Vite
- Bootstrap 5
- Bootstrap Icons
- CSS personalizado

## Instalación y ejecución

1. Clonar el repositorio:
   ```bash
   git clone https://github.com/MandyBrox/BS-R1_PortfolioPersonal.git
   ```

2. Entrar en la carpeta del proyecto:
   ```bash
   cd BS-R1_PortfolioPersonal
   ```

3. Instalar las dependencias:
   ```bash
   npm install
   ```

4. Iniciar el servidor de desarrollo:
   ```bash
   npm run dev
   ```

## Estructura del proyecto

```text
src/
├── assets/
│   ├── fonts/
│   └── imágenes del proyecto
├── components/
│   ├── Navbar.jsx
│   ├── Hero.jsx
│   ├── About.jsx
│   ├── Skills.jsx
│   ├── Projects.jsx
│   ├── ProjectCard.jsx
│   ├── Contact.jsx
│   └── Footer.jsx
├── App.jsx
├── index.css
└── main.jsx
```

### Componentes

- **Navbar:** barra de navegación con enlaces a las distintas secciones.
- **Hero:** presentación inicial con fotografía, nombre y descripción profesional.
- **About:** sección de presentación personal.
- **Skills:** muestra las habilidades mediante barras de progreso generadas a partir de un array.
- **Projects:** contiene los datos de los proyectos y genera las tarjetas mediante `.map()`.
- **ProjectCard:** muestra la información de cada proyecto mediante props.
- **Contact:** incluye la información y el enlace de contacto por correo electrónico.
- **Footer:** muestra los enlaces a redes sociales y el año actual.

## Estilos y personalización

La maquetación y los estilos de la página se han desarrollado principalmente utilizando las clases y utilidades de Bootstrap 5.

Se ha utilizado CSS personalizado para definir la identidad visual del portfolio, incluyendo las tipografías locales, la paleta de colores, algunos tamaños específicos de texto y determinados ajustes de diseño que no se podían conseguir directamente con las utilidades de Bootstrap.

## Uso de herramientas de inteligencia artificial

Se ha utilizado ChatGPT como herramienta de apoyo durante el desarrollo del proyecto para resolver dudas, comprender el funcionamiento de React y Bootstrap, recibir orientación sobre la organización de los componentes y revisar algunos cambios de código.

La implementación se ha realizado de forma progresiva, tomando las decisiones de diseño y aplicando los cambios durante el desarrollo.

## Estilos y personalización
La página utiliza el sistema de rejilla de Bootstrap para adaptar la distribución de los contenidos a diferentes tamaños de pantalla, facilitando su visualización en dispositivos móviles, tablets y ordenadores.