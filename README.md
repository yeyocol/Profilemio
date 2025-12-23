# Sergio Duarte - Marketing & Creative Growth Strategist

Landing page profesional para Sergio Duarte, especialista en marketing estratégico y crecimiento creativo.

## Características

### Diseño
- **Mobile-first responsive**: Optimizado para todos los dispositivos
- **Paleta de colores moderna**: Naranja vibrante (#FF6B35), Verde azulado (#00B4A6), Dorado (#D4AF37)
- **Tipografía limpia**: Inter font family para máxima legibilidad
- **Espaciado generoso**: Diseño respirable y fácil de escanear

### Secciones
1. **Hero**: Headline impactante con texto rotativo y CTA principal
2. **Problemas**: Identificación de pain points del cliente
3. **Amplificación**: Consecuencias de no actuar
4. **Perspectiva**: Cambio de mindset necesario
5. **Servicios**: Tres perfiles diferenciados (Marketing Specialist, Creative Strategist, Integrado)
6. **Diferenciadores**: Por qué trabajar con Sergio
7. **FAQ**: Preguntas frecuentes con accordion
8. **CTA Final**: Llamado a la acción principal
9. **Footer**: Información de contacto y enlaces

### Funcionalidades JavaScript
- ✅ Texto rotativo en hero
- ✅ Navbar con efecto scroll
- ✅ Navegación móvil responsive
- ✅ Smooth scroll para anclas
- ✅ FAQ accordion interactivo
- ✅ Contadores animados para estadísticas
- ✅ Animaciones de scroll reveal
- ✅ Lazy loading de imágenes
- ✅ Tracking de analytics (opcional)

### Optimizaciones
- **Performance**: Carga rápida con lazy loading
- **SEO**: Meta tags optimizados
- **Accesibilidad**: Cumple con WCAG guidelines
- **Analytics ready**: Preparado para Google Analytics

## Estructura de Archivos

```
/
├── index.html          # Estructura HTML principal
├── styles.css          # Estilos CSS completos
├── script.js           # JavaScript interactivo
└── README.md          # Documentación
```

## Instalación y Uso

### Opción 1: Servidor Local Simple
```bash
# Python 3
python -m http.server 8000

# Python 2
python -m SimpleHTTPServer 8000

# Node.js (con http-server)
npx http-server
```

### Opción 2: Abrir directamente
Simplemente abre `index.html` en tu navegador web.

## Personalización

### Cambiar Colores
Edita las variables CSS en `styles.css`:
```css
:root {
    --color-primary: #FF6B35;
    --color-secondary: #00B4A6;
    --color-accent: #D4AF37;
    /* ... más colores */
}
```

### Modificar Contenido
Todo el contenido está en `index.html` y es fácilmente editable.

### Agregar Imágenes
1. Crea una carpeta `/assets/images/`
2. Agrega tus imágenes
3. Actualiza las referencias en el HTML

### Configurar Analytics
Agrega tu código de Google Analytics en el `<head>` de `index.html`:
```html
<!-- Google Analytics -->
<script async src="https://www.googletagmanager.com/gtag/js?id=GA_MEASUREMENT_ID"></script>
<script>
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());
  gtag('config', 'GA_MEASUREMENT_ID');
</script>
```

## Tecnologías Utilizadas

- **HTML5**: Estructura semántica
- **CSS3**: Variables CSS, Grid, Flexbox, Animaciones
- **JavaScript (Vanilla)**: Sin dependencias externas
- **Google Fonts**: Inter font family

## Compatibilidad

- ✅ Chrome (últimas 2 versiones)
- ✅ Firefox (últimas 2 versiones)
- ✅ Safari (últimas 2 versiones)
- ✅ Edge (últimas 2 versiones)
- ✅ Mobile browsers (iOS Safari, Chrome Mobile)

## Performance

- 📊 Lighthouse Score Target: 90+
- ⚡ First Contentful Paint: < 1.5s
- 🎨 Largest Contentful Paint: < 2.5s
- 📱 Mobile-friendly
- ♿ Accessibility compliant

## Mejoras Futuras

- [ ] Agregar foto profesional real en hero
- [ ] Implementar formulario de contacto funcional
- [ ] Agregar más casos de estudio / portfolio
- [ ] Integrar CRM (HubSpot, Mailchimp, etc.)
- [ ] Agregar blog section
- [ ] Modo oscuro (dark mode)
- [ ] Multiidioma (ES/EN)

## Contacto

**Sergio David Duarte**
- WhatsApp: +57 310 892 5751
- Email: sergiodavid07@gmail.com
- Portfolio: sergioduarte.pro
- LinkedIn: linkedin.com/in/sergiodavidduarte

## Licencia

© 2025 Sergio David Duarte. Todos los derechos reservados.
