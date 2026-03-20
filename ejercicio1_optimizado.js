
function analizarEficienciaOptimizado(datos) {
    // 1. Validación inicial (Early Return)
    if (!datos || datos.length === 0) return null;

    let variable = 5;
    const resultados = [];

    console.log("--- Iniciando Procesamiento ---");

    for (let i = 0; i < datos.length; i++) {
        // Transformación de los datos
        let elementoTransformado = datos[i] * 2; 
        let valor = elementoTransformado + 10;   
        
        // Incremento del umbral dinámico
        variable += 1;

        // Lógica de decisión
        if (valor >= (variable + 5)) {
            console.log(`Índice ${i}: Advertencia (Valor ${valor} es alto)`);
        } else {
            ejecutarAccionOptimizado(valor); 
        }

        // Guardar el resultado transformado
        resultados.push(elementoTransformado);
    }

    return resultados;
}

/**
 * Simula una acción secundaria en tiempo constante O(1)
 */
function ejecutarAccionOptimizado(valor) {
    console.log(`Ejecutando acción con: ${valor}`); 
}

// --- CASOS DE PRUEBA PARA VER EN CONSOLA ---

// Prueba 1: Números pequeños
console.log("\nRESULTADO PRUEBA 1:", analizarEficienciaOptimizado([1, 2, 3]));

// Prueba 2: Números negativos (como en tu ejemplo anterior)
console.log("\nRESULTADO PRUEBA 2:", analizarEficienciaOptimizado([-5, -4, -3]));

// Prueba 3: Array vacío
console.log("\nRESULTADO PRUEBA 3:", analizarEficienciaOptimizado([]));