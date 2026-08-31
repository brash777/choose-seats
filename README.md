# ✈️ Choose Seats

Interfaz de selección de asientos para vuelos, construida con **React 18**, **Vite 5** y **Tailwind CSS 3**.

---

## Vista previa

| Desktop (≥ 860 px) | Mobile (< 860 px) |
|---|---|
| Tarjeta centrada de hasta 1040 px con mapa de asientos y card 3D lateral | Frame de teléfono simulado con bottom sheet deslizable |

---

## Stack

| Herramienta | Versión |
|---|---|
| React | 18.3.1 |
| Vite | 5.4.8 |
| Tailwind CSS | 3.4.13 |
| lucide-react | 0.446.0 |

---

## Estructura del proyecto

```
chooseseats/
├── index.html
├── vite.config.js
├── tailwind.config.js
├── postcss.config.js
└── src/
    ├── main.jsx              # Entry point
    ├── App.jsx               # Root wrapper
    ├── index.css             # Tailwind directives
    ├── ChooseSeats.jsx       # Orquestador: estado, lógica, responsive switch
    ├── data/
    │   └── sections.js       # Datos de secciones, constantes y helpers
    └── components/
        ├── DesktopView.jsx   # Layout ≥ 860 px
        ├── MobileView.jsx    # Layout < 860 px
        ├── Fuselage.jsx      # SVG del fuselaje con highlight de sección
        ├── SeatMap.jsx       # Grilla de asientos (Business + Standard)
        ├── SectionTabs.jsx   # Tabs numerados 1 / 2 / 3
        ├── LegendItem.jsx    # Ítem de leyenda (color + label)
        ├── Seat.jsx          # Botón de asiento individual
        └── Chip.jsx          # Chip de asiento seleccionado con × para quitar
```

---

## Instalación y uso

```bash
# 1. Instalar dependencias
npm install

# 2. Servidor de desarrollo
npm run dev
# → http://localhost:5173

# 3. Build de producción
npm run build

# 4. Vista previa del build
npm run preview
```

---

## Reglas de negocio

| Regla | Valor |
|---|---|
| Máximo de asientos seleccionables | **4** |
| Secciones | Business (1) · Premium (2) · Economy (3) |
| Breakpoint responsive | **860 px** |

### Colores de asientos

| Estado | Color |
|---|---|
| Disponible | `#E7E7EA` |
| Ocupado | `#9C9CA3` |
| Seleccionado | `#5D4FEB` |
| Botón Confirmar | `#CFFF4D` |
