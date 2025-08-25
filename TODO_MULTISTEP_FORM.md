# Plan de Implementación - Formulario Multi-paso de Cotización

## Tareas a Completar

1. **Modificar Cotizar.jsx**
   - [x] Convertir el formulario actual en un sistema multi-paso
   - [x] Agregar estado para controlar el paso actual
   - [x] Implementar navegación entre pasos

2. **Crear Componentes de Pasos**
   - [x] Paso 1: Información de Contacto (basado en el formulario actual)
   - [x] Paso 2: Detalles del Producto (cantidad, especificaciones adicionales)
   - [x] Paso 3: Confirmación y Resumen

3. **Implementar Navegación**
   - [x] Botones "Siguiente" y "Atrás"
   - [x] Validación de datos entre pasos
   - [x] Persistencia de datos entre pasos

4. **Estilos y UX**
   - [ ] Indicador de progreso (paso actual/total)
   - [ ] Estilos consistentes con el diseño Figma
   - [ ] Mensajes de validación

5. **Testing**
   - [ ] Probar flujo completo del formulario
   - [ ] Verificar persistencia de datos
   - [ ] Validar estilos y responsividad

## Estructura de Datos del Formulario

```javascript
const [formData, setFormData] = useState({
  // Paso 1: Información de contacto
  nombre: "",
  cuit: "",
  email: "",
  telefono: "",
  direccion: "",
  
  // Paso 2: Detalles del producto
  cantidad: 1,
  especificaciones: "",
  fechaEntrega: "",
  
  // Paso 3: Confirmación
  terminosAceptados: false
});
```

## Pasos del Formulario

1. **Paso 1**: Información de contacto (existente)
2. **Paso 2**: Detalles específicos del producto
3. **Paso 3**: Resumen y confirmación
