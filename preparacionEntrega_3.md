# Preparación Entrega Final — Semanas 9, 10 y 11

Resumen de trabajo pendiente para completar el portafolio hasta la Entrega Final
(Cinemática → Dinámica → Leyes de Conservación → Gravitación → **Oscilaciones y
Mecánica de Fluidos**). Incluye, por tema: fórmulas y datos listos para usar,
el caso de Ingeniería del Software (con su justificación física), y el
elemento de apoyo propuesto. Cierra con un análisis de qué componentes del
código actual son reutilizables para estos temas nuevos y qué falta crear.

Estado actual: Semana 9 (MAS) ✔ publicado. Pendientes: Péndulo de Torsión,
Ondas Estacionarias, Presión sobre paredes, Presión-velocidad (Bernoulli),
Cavitación/golpe de ariete — 5 páginas nuevas.

---

## Semana 9 — Péndulo de Torsión

**No se vio en clase** → hay que documentar el concepto desde cero, con más
detalle conceptual que en los demás temas.

### Concepto físico
Un disco o barra suspendido de un alambre/fibra que, al girarlo un ángulo θ y
soltarlo, oscila por la torsión restauradora del alambre — el análogo
rotacional del sistema masa-resorte.

```
τ = -κθ                         (torque restaurador, análogo a F = -kx)
I·(d²θ/dt²) = -κθ  →  ω = √(κ/I)
T = 2π√(I/κ)
```
- κ: constante de torsión del alambre (N·m/rad)
- I: momento de inercia del disco/barra respecto al eje del alambre (kg·m²)
- θ(t) = θ₀ cos(ωt + φ)

### Datos de ejemplo (para el "Ejemplo Resuelto")
- Disco de I = 5×10⁻⁴ kg·m², alambre con κ = 0.08 N·m/rad
  → ω = √(0.08/5×10⁻⁴) ≈ 12.65 rad/s, T ≈ 0.497 s
- Uso clásico: balanza de torsión de Cavendish (medición de G) — buen gancho
  histórico/conceptual.

### Caso de Ingeniería del Software
**Caso específico**: calibración de un sensor MEMS giroscópico/acelerómetro
(el mismo tipo de sensor que trae un smartphone o un dron) — el elemento
sensible interno de muchos MEMS es literalmente una micro-estructura que
tuerce una fibra o resorte de torsión y mide el ángulo de torsión resultante
para inferir una fuerza o velocidad angular aplicada.

**Concepto aplicado**: T = 2π√(I/κ), y τ = -κθ para convertir el ángulo medido
en el torque (y de ahí la magnitud física) que lo produjo.

**Justificación (borrador para la página)**: el firmware del sensor no puede
usar una tabla de "ángulo → magnitud física" fija, porque κ e I varían de una
unidad fabricada a otra (tolerancias de manufactura) y cambian con la
temperatura. Calcular con el modelo físico permite calibrar cada sensor
individualmente (midiendo su propio T) y corregir en tiempo real por
temperatura, en vez de asumir una curva de fábrica que degrada la precisión
con el tiempo y con las condiciones ambientales.

### Elemento de apoyo propuesto
Diagrama estático (disco + alambre + ángulo θ) es suficiente; si hay tiempo,
un slider de κ que recalcule T en vivo (mismo patrón que `TorqueSimulator.astro`).

---

## Semana 10 — Ondas Estacionarias en Instrumentos Musicales

### Concepto físico
Superposición de ondas incidente y reflejada en una cuerda o columna de aire
con extremos fijos (o uno abierto) que produce patrones estables de nodos y
antinodos.

```
Cuerda (ambos extremos fijos):     f_n = n·v/(2L),      n = 1,2,3...
Tubo abierto en ambos extremos:    f_n = n·v/(2L)
Tubo cerrado en un extremo:        f_n = (2n-1)·v/(4L), n = 1,2,3... (solo armónicos impares)
v_cuerda = √(T/μ)     (T = tensión, μ = masa lineal)
v_sonido(aire, 20°C) ≈ 343 m/s
```

### Datos de ejemplo
- Cuerda de guitarra: L = 0.65 m, μ = 0.005 kg/m, T = 70 N
  → v = √(70/0.005) ≈ 118.3 m/s → f₁ = v/(2L) ≈ 91 Hz (afinar con T)
- Tubo cerrado tipo clarinete: L = 0.6 m, v = 343 m/s
  → f₁ = 343/(4×0.6) ≈ 143 Hz (solo impares: f₁, 3f₁, 5f₁...)

### Caso de Ingeniería del Software
**Caso específico**: síntesis de sonido por modelado físico ("physical
modeling synthesis") en un instrumento virtual/VST tipo Karplus-Strong, o el
motor de audio de un juego que simula una cuerda de guitarra o un tubo de
viento en tiempo real según la nota que el usuario toca.

**Concepto aplicado**: f_n = n·v/(2L) (o la variante de tubo cerrado), y
v = √(T/μ) para que la tensión/longitud que el jugador o instrumentista
manipula cambie el timbre correctamente.

**Justificación (borrador)**: un sampler que solo reproduce grabaciones fijas
por nota necesita una muestra distinta por cada combinación de nota,
articulación e instrumento — miles de archivos de audio. Sintetizar con la
ecuación de onda estacionaria permite generar cualquier nota, cualquier
longitud de cuerda o afinación (incluso micro-tonalidades que nunca se
grabaron) a partir de 3-4 parámetros físicos, con un costo de almacenamiento
casi nulo y control expresivo continuo (glissando, bending) que un sampler no
puede reproducir de forma creíble.

### Elemento de apoyo propuesto — candidato fuerte a la visualización interactiva
Slider de longitud L (o tensión T) que recalcula f₁ y redibuja el patrón de
onda estacionaria (nodos/antinodos) en un `<canvas>` o SVG animado con
`requestAnimationFrame`. Es el ejemplo más natural para "ver la ecuación
recalcularse" porque el resultado (tono/patrón) es intuitivo.

---

## Semana 10 — Presión sobre las Paredes de un Contenedor

**Ejemplo elegido**: presa (dam) — permite reforzar la dependencia con la
profundidad, que es el punto pedagógico central del tema.

### Concepto físico
```
P(h) = P_atm + ρ·g·h              (presión hidrostática a profundidad h)
F = ∫ P dA                        (fuerza neta sobre una pared vertical)
Para pared rectangular de ancho w y altura H (contenedor lleno hasta H):
  F = ½ρgH²w
  (el centro de presión está a H/3 desde la base, no a H/2 — dato clave para el diseño estructural)
```

### Datos de ejemplo
- Presa con agua hasta H = 40 m, ancho w = 100 m, ρ = 1000 kg/m³, g = 9.8 m/s²
  → F = ½×1000×9.8×40²×100 ≈ 7.84×10⁸ N (~784 000 toneladas-fuerza)
- Presión en la base: P = ρgh = 1000×9.8×40 ≈ 392 000 Pa (≈ 3.9 atm) sobre lo atmosférico

### Caso de Ingeniería del Software
**Caso específico**: motor de simulación de fluidos/estructuras para un
gemelo digital (digital twin) de una presa o un tanque industrial, que
monitorea sensores de presión en tiempo real y predice el esfuerzo sobre las
paredes ante distintos niveles de llenado — o, en videojuegos, el cálculo de
la fuerza de "empuje" del agua sobre una compuerta simulada.

**Concepto aplicado**: P(h) = ρgh y F = ½ρgH²w para convertir el nivel de agua
(variable que sí cambia) en la fuerza real sobre la estructura.

**Justificación (borrador)**: una tabla fija de "fuerza por nivel de agua",
calculada una vez para una geometría y densidad de fluido específicas, se
rompe apenas cambia cualquier variable de entrada: distinto ancho de presa,
agua con sedimentos (mayor ρ), o un nivel intermedio no tabulado exactamente.
La fórmula P = ρgh generaliza a cualquier profundidad, geometría (integrando
sobre el área real) y fluido, lo cual es indispensable en un gemelo digital
que debe responder a condiciones reales medidas por sensores y no a un
escenario de diseño fijado de antemano.

### Elemento de apoyo propuesto
Diagrama de la presa con gradiente de color por profundidad (más presión =
más oscuro/rojo) — SVG estático es suficiente; opcionalmente slider de nivel
de agua H que recalcule F y reescale el gradiente.

---

## Semana 11 — Relación entre Presión y Velocidad de un Fluido (Bernoulli)

**Ejemplo elegido**: perfil alar (avión) — es el más ilustrativo del efecto
Bernoulli/sustentación y conecta bien con el tema de Semana 8 (aeroespacial),
manteniendo la línea temática del portafolio.

### Concepto físico
```
Ecuación de Bernoulli (flujo incompresible, sin fricción, línea de corriente):
  P + ½ρv² + ρgh = constante

Para un ala (h≈constante, comparando extradós/intradós):
  P1 + ½ρv1² = P2 + ½ρv2²
  ΔP = ½ρ(v2² - v1²)
  L (sustentación) = ΔP · A_ala   (aprox. — el modelo real usa el coeficiente de sustentación C_L)
```

### Datos de ejemplo
- Aire ρ ≈ 1.225 kg/m³, v_extradós = 260 m/h → convertir a m/s;
  usar valores típicos de crucero: v_intradós = 230 m/s, v_extradós = 250 m/s
  → ΔP = ½×1.225×(250² − 230²) = ½×1.225×9600 ≈ 5 880 Pa
- Ala de A = 122 m² (tipo Boeing 737) → L ≈ 5 880 × 122 ≈ 7.17×10⁵ N por unidad
  de sustentación diferencial (ilustrativo, no el cálculo completo de C_L)

### Caso de Ingeniería del Software
**Caso específico**: CFD (Computational Fluid Dynamics) simplificado en un
simulador de vuelo o en el motor de físicas de un juego de carreras/aviones
(cálculo de downforce en un alerón de F1, o sustentación en un ala) en tiempo
real según la velocidad del vehículo.

**Concepto aplicado**: P + ½ρv² = constante, para derivar la fuerza
aerodinámica a partir de la velocidad relativa del aire sobre cada superficie.

**Justificación (borrador)**: una tabla de "downforce/sustentación por
velocidad" registrada en un túnel de viento solo es válida para el ángulo de
ataque, la altitud (densidad del aire) y la geometría exactas con que se
midió. Un simulador necesita responder a combinaciones que el jugador crea
en tiempo real (girar el volante, cambiar de altitud, dañar el alerón):
calcular con Bernoulli/ecuaciones de fluido generaliza a cualquier
configuración geométrica y de velocidad sin necesitar una medición previa
para cada caso, que es exactamente por qué los simuladores de vuelo
profesionales (y los juegos de carreras de gama alta) usan modelos
aerodinámicos calculados y no tablas de lookup puras.

### Elemento de apoyo propuesto — segundo candidato fuerte a interactividad
Slider de velocidad del aire → recalcula ΔP y el largo relativo de los
vectores de presión sobre/bajo el perfil alar en un SVG (mismo patrón que
`TorqueSimulator.astro`, adaptado).

---

## Semana 11 — Cavitación y/o Golpe de Ariete en Tuberías

**Tema elegido: Golpe de ariete** (water hammer) — más aplicable a software
industrial/IoT que la cavitación pura, y tiene una fórmula cerrada simple
(ecuación de Joukowsky) ideal para un caso de ingeniería concreto.

### Concepto físico
```
Ecuación de Joukowsky (sobrepresión por cierre instantáneo de válvula):
  ΔP = ρ·c·Δv
  c (celeridad de la onda de presión) = 1 / √(ρ(1/K + D/(E·e)))
    K: módulo de compresibilidad del fluido
    D: diámetro interno de la tubería, e: espesor de pared, E: módulo de Young del material

Tiempo crítico de cierre:  t_c = 2L/c
  Si el tiempo real de cierre de la válvula < t_c → golpe de ariete "instantáneo" (peor caso, aplica Joukowsky completo)
  Si es mayor → sobrepresión reducida (fórmula de Michaud)
```

### Datos de ejemplo
- Agua ρ = 1000 kg/m³, tubería de acero, c ≈ 1200 m/s (valor típico agua-acero)
- Válvula que corta un flujo de v = 2 m/s a v = 0 instantáneamente:
  → ΔP = 1000 × 1200 × 2 = 2.4×10⁶ Pa ≈ 24 atm de sobrepresión — suficiente
  para reventar tubería si no se diseña con margen.
- Tubería de L = 500 m → t_c = 2×500/1200 ≈ 0.83 s (cierre debe ser más lento
  que esto para evitar el peor caso)

### Caso de Ingeniería del Software
**Caso específico**: sistema de control industrial/IoT (SCADA) para una red
de tuberías o una planta de bombeo, donde el firmware de la válvula decide la
velocidad de cierre para evitar sobrepresión, y/o un sistema de monitoreo
predictivo que alerta cuando una secuencia de cierre programada excede el
límite seguro de ΔP.

**Concepto aplicado**: ΔP = ρ·c·Δv y t_c = 2L/c, para calcular en el
controlador el tiempo mínimo de cierre seguro según la tubería real
instalada.

**Justificación (borrador)**: una tabla fija de "tiempo de cierre seguro"
solo sería válida para una tubería con la longitud, diámetro, material y
fluido exactos con que se calculó esa tabla; cualquier tramo de tubería
distinto (una instalación nueva, un ramal más largo, otro fluido) requeriría
volver a probar físicamente el sistema —arriesgando justo el daño que se
quiere evitar— para obtener un nuevo valor tabulado. Calcular ΔP y t_c a
partir de las ecuaciones físicas permite que el mismo controlador se
reconfigure con los parámetros de cualquier instalación (L, D, material,
fluido) y calcule el límite seguro sin necesidad de pruebas destructivas,
algo crítico en un sistema de control real donde "probar hasta que falle" no
es una opción aceptable.

### Elemento de apoyo propuesto
Diagrama de la tubería con la onda de presión propagándose desde la válvula;
opcionalmente gráfico de ΔP vs. tiempo de cierre (curva que decae desde el
valor de Joukowsky) para mostrar por qué cerrar más lento reduce el golpe.

---

## Análisis de Arreglos Aplicables (reutilización de componentes)

Componentes ya existentes en `src/components/` y su aplicabilidad a los 5
temas pendientes:

| Componente | Reutilizable tal cual | Notas |
|---|---|---|
| `FormulaBox.astro` | Sí, en los 5 temas | Ya soporta fórmulas KaTeX + nota; no requiere cambios. |
| `TopicLayout.astro` | Sí, en los 5 temas | Solo cambiar props (title, week, avance="Entrega Final", prev/next). |
| `F1Example.astro` | Parcial | Encaja bien para Ondas Estacionarias (motor de audio de un juego de carreras no aplica, pero sí sirve el patrón visual) y para Bernoulli (downforce de alerón — mismo dominio F1 ya usado en Torque/Oscilaciones). Para Péndulo de Torsión, Presión en contenedor y Golpe de ariete, el dominio F1 no encaja temáticamente: mejor crear variante o reusar `SpaceExample`/genérico. |
| `SpaceExample.astro` | Parcial | Podría no aplicar directamente a fluidos; revisar si conviene generalizar a un `EngExample.astro` genérico (sensor MEMS, SCADA industrial, sampler de audio) en vez de forzar el ángulo F1/espacial en los 3 temas donde no calza. |
| `TorqueSimulator.astro` (nuevo) | Patrón reutilizable | Su estructura (slider vanilla-JS + `data-out` spans + recomputo en `input`) es el molde a copiar para: **slider de longitud de cuerda** (Ondas Estacionarias) y **slider de velocidad del aire** (Bernoulli) — los dos candidatos fuertes de esta entrega para "elemento de apoyo interactivo". |

**Recomendación de alcance para la Entrega Final** (dado el volumen de 5
páginas nuevas):
1. Crear `EngExample.astro` genérico (título, caso, dominio libre vía prop
   `icon`/`domain`) para no forzar F1/espacio en temas de fluidos.
2. Priorizar la visualización interactiva en **Ondas Estacionarias** (slider
   de L → redibuja nodos/antinodos) por ser la más intuitiva de "ver
   recalcularse", ya que el plus de interactividad de esta entrega ya se
   cumplió en Torque.
3. Los demás temas (Péndulo de Torsión, Presión en contenedor, Golpe de
   ariete) pueden apoyarse en diagramas SVG estáticos + el bloque
   `.info-box` de justificación, siguiendo el mismo formato ya usado en
   Torque/Momento Angular/Oscilaciones/Exploración Espacial.
4. Actualizar `src/pages/index.astro` (secciones de nav) para agregar las 5
   rutas nuevas bajo "Entrega Final", semanas 10 y 11.
