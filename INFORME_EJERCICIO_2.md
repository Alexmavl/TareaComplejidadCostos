# Informe de Análisis y Optimización de Algoritmos - Ejercicio 2
**Autor:** Marvin Alexander Vásquez López
**Catedrático:** Ing. Mayen

## 1. Identificación de Ineficiencias (Estado Actual)
El algoritmo `ejercicio2.js` presenta una complejidad crítica de **$O(2^n)$** (Exponencial). Como ingeniero, determino que este código no es apto para entornos de producción debido a su crecimiento fuera de control.

### Justificación del Impacto:
* **Recursión Ineficiente:** La función `calcularRecursion` implementa el cálculo de Fibonacci sin control de estado. Al no almacenar resultados previos, el árbol de llamadas crece exponencialmente, duplicando el trabajo en cada nivel de profundidad.
* **Redundancia en Matrices:** Se detectó que el cálculo de la matriz $n \times n$ ($O(n^2)$) se realizaba innecesariamente dentro del bucle de procesamiento de datos, lo que elevaba el costo operativo a un orden cúbico $O(n^3)$ en esa sección específica.



## 2. Propuesta de Optimización: Programación Dinámica
Para mitigar el costo exponencial, he implementado una técnica de **Memoization**:

1.  **Caché de Estados:** He introducido una estructura de datos (Map) para almacenar los resultados de la recursión. Esto garantiza que cada valor de $n$ se calcule una única vez.
2.  **Reducción de Complejidad:** Esta técnica transforma la función de un orden **$O(2^n)$** a un orden **$O(n)$**.
3.  **Aislamiento de Matriz:** He extraído la inicialización de la matriz fuera del flujo iterativo de los datos, manteniendo un costo constante de $O(n^2)$ para dicha estructura.

## 3. Comparativa de Eficiencia
| Entrada ($n$) | Costo Original ($2^n$) | Costo Optimizado ($n^2$) | Estado de Sistema |
| :--- | :--- | :--- | :--- |
| 20 | 1,048,576 ops | 400 ops | Funcional |
| 50 | 1.12 Quadrillion ops | 2,500 ops | **Original: Bloqueo Crítico** |

**Conclusión:** La implementación de Programación Dinámica permite que el algoritmo pase de ser teóricamente inejecutable para $n > 50$ a ser instantáneo, garantizando la estabilidad del hardware y el uso eficiente de la CPU.