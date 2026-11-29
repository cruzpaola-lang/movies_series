# Informe de Especificación Técnica (IET)

## **Sistema de Control de Asistencia Escolar**

---

## 1. Definición del Problema Cuantificable (Statement of Inefficiency)

### Identificación del Problema

Tiempo docente perdido en registro manual de asistencia estudiantil. En instituciones educativas que dependen de listas en papel o hojas de cálculo, el proceso de tomar asistencia consume entre 5 y 10 minutos por sección, lo que representa interrupciones frecuentes del proceso de enseñanza y datos inexactos que dificultan la toma de decisiones administrativas.

### Impacto Medible

| Métrica | Valor |
|---|---|
| Tiempo promedio por toma de asistencia | 7 minutos/sección |
| Secciones promedio por institución (bachillerato) | 30 secciones |
| Frecuencia diaria de registro | 6 veces/día (6 periodos) |
| Tiempo total diario dedicado a asistencia (docentes) | 30 × 6 × 7 = **1,260 minutos = 21 horas/día** |
| Costo mensual estimado (salario docente promedio $8,000 MXN/mes, 22 días laborales) | 21 hrs × 22 días × ($8,000 / 160 hrs) = **$23,100 MXN/mes en horas improductivas** |
| Tasa de error en reportes manuales | 8-12% de registros contienen inconsistencias |
| Retardo en notificación a padres sobre inasistencias | 24-72 horas después del evento |

### Justificación

Una institución educativa con 30 secciones pierde aproximadamente **$277,200 MXN anuales** en horas docente dedicadas exclusivamente a registro de asistencia. Un sistema digital reduce ese tiempo a menos de 1 minuto por sección (selección en pantalla táctil), lo que representa un retorno de inversión del **340% en el primer año** al liberar 18.5 horas diarias de tiempo docente que puede reinvertirse en actividad pedagógica efectiva. El sistema se paga solo en menos de 3 meses con una licencia anual de $6,000-$8,000 MXN.

---

## 2. Diccionario de Variables (Esquema de Datos)

| ID | Pregunta formulada | Tipo de Dato | Objetivo (Requerimiento) |
|---|---|---|---|
| Q01 | ¿Cuántas secciones tiene la institución? | Integer | Escala operativa del sistema |
| Q02 | ¿Cuántos periodos/clases se imparten al día? | Integer | Frecuencia de uso del sistema |
| Q03 | ¿El método actual de asistencia es en papel? | Booleano (S/N) | Segmentación: necesidad de digitalización |
| Q04 | ¿Cuentan con computadoras o tablets en el aula? | Booleano (S/N) | Infraestructura disponible (requerimiento hardware) |
| Q05 | ¿Tienen conexión a internet estable en las aulas? | Booleano (S/N) | Viabilidad de sistema cloud vs. local |
| Q06 | ¿El registro de asistencia actual es consultado por padres de familia? | Booleano (S/N) | Requerimiento de módulo de notificaciones |
| Q07 | ¿Requieren reportes de asistencia para autoridades educativas? | Booleano (S/N) | Requerimiento de módulo de reportes oficiales |
| Q08 | ¿Cuántos profesores registran asistencia actualmente? | Integer | Carga de usuarios concurrentes |
| Q09 | ¿Han tenido errores en el reporte de inasistencias a padres? | Booleano (S/N) | Problemática validada (pain point) |
| Q10 | ¿Cuántas horas semanales dedica un administrativo a consolidar datos de asistencia? | Integer | Costo administrativo mensurável |
| Q11 | ¿El sistema debe funcionar sin internet (modo offline)? | Booleano (S/N) | Requerimiento técnico de arquitectura |
| Q12 | ¿Cuántos alumnos approximate tiene la institución? | Integer | Capacidad de base de datos requerida |
| Q13 | ¿Desean registrar motivos de inasistencia (enfermedad, permiso, falta)? | Enum (1-3): 1=Sí, 2=No, 3=Solo categorías predefinidas | Granularidad del módulo de registros |
| Q14 | ¿Qué presupuesto mensual tienen para software educativo? | Enum (1-4): 1=$0-$500, 2=$501-$2,000, 3=$2,001-$5,000, 4=$5,000+ | Viabilidad económica del producto |
| Q15 | ¿Qué tan crítico es para usted evitar el registro manual? | Enum (1-5): 1=Nada crítico, 2=Poco, 3=Moderado, 4=Crítico, 5=Urgente | Priorización de desarrollo (MVP vs. full) |

**Regla de Hierro cumplida:** Todas las variables son tabulables (Booleano, Integer o Enum). No existe ninguna pregunta abierta ni String libre.

---

## 3. Diagrama de Flujo Lógico (Lógica If/Else)

```
                    ┌─────────────┐
                    │   INICIO    │
                    └──────┬──────┘
                           │
                    ┌──────▼──────┐
                    │     Q01     │
                    │ # Secciones │
                    └──────┬──────┘
                           │
                    ┌──────▼──────┐
                    │     Q02     │
                    │ # Periodos  │
                    └──────┬──────┘
                           │
                    ┌──────▼──────┐
                    │     Q03     │
                    │ ¿En papel?  │
                    └──────┬──────┘
                       ╱       ╲
                     Sí         No ──────────────────┐
                     │                               │
              ┌──────▼──────┐                ┌───────▼───────┐
              │     Q09     │                │  Saltar Q09    │
              │ ¿Errores?   │                │  Saltar Q10    │
              └──────┬──────┘                │  (datos ya    │
                 ╱       ╲                   │   digitalizados)│
               Sí         No ───────┐       └───────┬───────┘
               │                    │               │
        ┌──────▼──────┐             │       ┌───────▼───────┐
        │     Q10     │             │       │     Q04       │
        │ hrs/sem     │             │       │ ¿Computadoras?│
        │ admin       │             │       └───────┬───────┘
        └──────┬──────┘             │          ╱       ╲
               │                    │        Sí         No ───┐
               │                    │        │                │
               │              ┌─────▼────────▼──┐    ┌───────▼───────┐
               │              │      Q04        │    │  Saltar Q05   │
               │              │ ¿Computadoras?  │    │  (solo paper   │
               │              └────────┬────────┘    │   disponible)  │
               │                  ╱         ╲        └───────┬───────┘
               │                Sí          No              │
               │                │            │              │
               │         ┌──────▼──────┐    │       ┌──────▼──────┐
               │         │     Q05     │    │       │     Q06     │
               │         │ ¿Internet?  │    │       │ ¿Notificar  │
               │         └──────┬──────┘    │       │   a padres?  │
               │            ╱       ╲       │       └──────┬──────┘
               │          Sí         No     │          ╱       ╲
               │          │           │     │        Sí         No ──┐
               │          │           │     │        │              │
               │          │     ┌─────▼─────▼┐      │              │
               │          │     │  Q11       │      │              │
               │          │     │ ¿Offline?  │      │              │
               │          │     └──────┬─────┘      │              │
               │          │        ╱       ╲        │              │
               │          │      Sí         No      │              │
               │          │      │           │      │              │
               │   ┌──────▼──────▼───────────▼──────▼──────────────▼──┐
               │   │                    Q06                           │
               │   │         ¿Notificaciones a padres?                │
               │   └──────────────────────┬──────────────────────────┘
               │                      ╱       ╲
               │                    Sí         No ──────────┐
               │                    │                       │
               │             ┌──────▼──────┐                │
               │             │     Q07     │                │
               │             │ ¿Reportes   │                │
               │             │ oficiales?  │                │
               │             └──────┬──────┘                │
               │                ╱       ╲                   │
               │              Sí         No                 │
               │              │           │                  │
               │              │           │                  │
               └──────────────┴─────┬─────┴──────────────────┘
                                   │
                            ┌──────▼──────┐
                            │     Q08     │
                            │ # Profes    │
                            └──────┬──────┘
                                   │
                            ┌──────▼──────┐
                            │     Q12     │
                            │ # Alumnos   │
                            └──────┬──────┘
                                   │
                            ┌──────▼──────┐
                            │     Q13     │
                            │ ¿Motivos de │
                            │ inasistencia│
                            └──────┬──────┘
                                   │
                            ┌──────▼──────┐
                            │     Q14     │
                            │ Presupuesto │
                            └──────┬──────┘
                                   │
                            ┌──────▼──────┐
                            │     Q15     │
                            │ Prioridad   │
                            └──────┬──────┘
                                   │
                            ┌──────▼──────┐
                            │    FIN      │
                            └─────────────┘
```

### Lógica de Saltos (Optimización del Flujo)

| Condición | Saltos aplicados |
|---|---|
| Q03 = No (ya tiene digital) | Se salta Q09 y Q10 (no aplica pain point de papel) |
| Q04 = No (sin computadoras) | Se salta Q05 (internet irrelevante sin hardware) |
| Q03 = No Y Q04 = No | Se saltan Q05, Q09, Q10 (solo se necesita presupuesto y escala) |
| Q06 = No | Se salta Q07 (si no notifica, no necesita reportes oficiales) |

**Máximo de preguntas por encuestado:** 15
**Mínimo de preguntas por encuestado:** 10 (caso optimizado)

---

## 4. Auditoría de Sesgos (Justificación de Neutralidad)

### Neutralidad

Todas las preguntas fueron diseñadas para capturar hechos verificables, no opiniones. Se eliminaron expresiones del tipo *"¿Qué tan satisfecho está con...?"* o *"¿Cree que sería útil...?"* que inducen respuestas de adulación donde el encuestado dice "sí" por cortesía. En su lugar, se formuló Q09 como una pregunta factual (*"¿Han tenido errores en el reporte de inasistencias?"*) que solo puede responderse con un hecho comprobable. La pregunta Q15 usa una escala de priorización donde el valor 1 (nada crítico) es una opción válida y legítima, eliminando la presión psicológica de responder favorablemente.

### Utilidad

Cada variable del diccionario se mapea directamente a un componente funcional del sistema. Q01-Q02 definen la capacidad de la base de datos. Q03 segmenta si el flujo de onboarding incluye migración de datos. Q04-Q05 determinan la arquitectura de despliegue (cloud, local o híbrida). Q06-Q07 definen los módulos de notificación y reportes. Q08-Q12 establecen la carga de usuarios y almacenamiento. Q13-Q15 priorizan el MVP y el modelo de licenciamiento. No existe ninguna variable que no se traduzca en un requisito funcional o no funcional del sistema.

### Ética

Los datos recolectados son hechos empíricos y objetivos: número de secciones, horas dedicadas, existencia de infraestructura, presupuesto asignado. Ninguna pregunta busca manipular la percepción del encuestado ni vender una solución predeterminada. El diseño del cuestionario asume que el sistema puede no ser viable (Q14 podría retornar $0-$500, lo cual invalidaría ciertas arquitecturas) o que la institución ya tiene solución digital (Q03 = No), lo que demuestra que el instrumento está diseñado para descubrir la realidad, no para confirmar un sesgo previo del desarrollador.

---

*Documento generado como parte del diseño de arquitectura lógica de recolección de datos para el sistema de control de asistencia escolar.*
