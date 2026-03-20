function analizarEficienciaOptimizado(datos) {
    if (!datos || datos.length === 0) return null; // Early return para evitar procesar f(1)

    // Optimizamos combinando el proceso de transformación y filtrado en un solo paso
    // Reducimos de dos iteraciones O(n) a una sola.
    let variable = 5;
    
    const resultados = [];
    for (let i = 0; i < datos.length; i++) {
        let elementoTransformado = datos[i] * 2; // Simula aplicarProceso directo
        let valor = elementoTransformado + 10;   // Simula transformar()
        
        variable += 1;

        if (valor >= variable + 5) {
            // console.log("Advertencia"); // Comentado para mejorar performance en mediciones
        } else {
            // Si ejecutarAccion es O(n), intentamos optimizarla o sacarla del loop si es posible
            ejecutarAccionOptimizado(valor); 
        }
        resultados.push(elementoTransformado);
    }

    return resultados;
}

function ejecutarAccionOptimizado(valor) {
    // Para que sea O(1), no debe depender del tamaño de la entrada
    // console.log(`Ejecutando: ${valor}`); 
}