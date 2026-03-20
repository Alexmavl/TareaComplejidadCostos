// Usamos un Map para almacenar resultados ya calculados (Memoization)
const memo = new Map();

function calcularRecursionOptimizada(n) {
    if (n <= 1) return 1;
    if (memo.has(n)) return memo.get(n);
    
    let resultado = calcularRecursionOptimizada(n - 1) + calcularRecursionOptimizada(n - 2);
    memo.set(n, resultado);
    return resultado;
}

function analizarComplejidadOptimizado(datos) {
    const n = datos.length;
    if (n === 0) return null;

    // Alternativa para la matriz: Si los valores no cambian por elemento, 
    // no es necesario recalcular toda la matriz dentro de un loop de listaResultados.
    // La sacamos del bucle principal.
    let matriz = Array.from({ length: n }, (_, i) => 
        Array.from({ length: n }, (_, j) => i + j)
    ); // O(n^2) calculada una sola vez.

    let listaResultados = datos.map(x => x * 2);
    let variable = 0;

    for (let elemento of listaResultados) {
        let valor = elemento + 10;
        variable += 1;

        if (valor > variable) {
            // Advertencia
        } else {
            // Ya no calculamos la matriz aquí dentro, ahorramos O(n^3)
            ejecutarAccion(valor);
        }
    }

    let resultado = Math.max(...listaResultados);
    let variableAuxiliar = calcularRecursionOptimizada(n); // Ahora es O(n)
    
    return resultado;
}