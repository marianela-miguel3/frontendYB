# Resumen del Proyecto

Este proyecto es una aplicación que permite a los usuarios cotizar productos de diferentes categorías. Los usuarios pueden navegar por las categorías, seleccionar productos y enviar sus datos de contacto para recibir una cotización.

## Estructura del Proyecto

```
src/
├── components/                # Componentes reutilizables
├── screens/                   # Pantallas de la aplicación
│   ├── HomepageDefault/       # Pantalla principal
│   │   ├── sections/          # Secciones de la pantalla principal
│   │   │   ├── Products/      # Sección de productos
│   │   │   │   ├── Cotizar.jsx # Componente para cotizar productos
│   │   │   │   ├── ProductList.jsx # Componente para listar productos
│   │   │   │   └── Products.jsx # Componente principal de productos
│   │   │   └── ...            # Otras secciones
│   └── ...                    # Otras pantallas
└── ...
```

## Funcionalidades Implementadas

- **Navegación entre categorías y productos**: Los usuarios pueden ver diferentes categorías de productos.
- **Formulario de cotización**: Los usuarios pueden ingresar sus datos de contacto para recibir una cotización.
- **Manejo de estado**: Se utiliza el estado de React para gestionar la información del formulario y la navegación entre componentes.

## Próximos Pasos

1. **Integrar nuevos componentes de Figma**: A medida que se vayan pasando nuevos diseños, se deben agregar las funcionalidades correspondientes.
2. **Pruebas**: Realizar pruebas exhaustivas para asegurar que todas las funcionalidades funcionen como se espera.
3. **Documentación**: Continuar documentando el proyecto a medida que se agreguen nuevas características.

Este archivo README.md servirá como guía para retomar el proyecto en el futuro y asegurarse de que todos los aspectos importantes estén cubiertos.
