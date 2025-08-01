// Script Personalizable para Ingreso de Diagnósticos HIS-MINSA
// ============================================================
// Script completo con todas las funciones disponibles

// CONFIGURACIÓN DE DIAGNÓSTICOS
// Puedes modificar esta lista o crear funciones para diferentes pacientes
let diagnosticos = [];

// FUNCIÓN PRINCIPAL
async function ingresarDiagnosticos() {
    if (diagnosticos.length === 0) {
        console.error('❌ No hay diagnósticos configurados. Usa una de las funciones de carga.');
        return;
    }
    
    console.log('🚀 Iniciando ingreso de diagnósticos...');
    console.log(`📋 Total de diagnósticos a ingresar: ${diagnosticos.length}`);
    
    for (let i = 0; i < diagnosticos.length; i++) {
        const dx = diagnosticos[i];
        console.log(`\n📍 Diagnóstico ${i + 1}/${diagnosticos.length}: ${dx.codigo}`);
        
        try {
            await ingresarDiagnostico(dx);
            console.log(`✅ ${dx.codigo} ingresado correctamente`);
        } catch (error) {
            console.error(`❌ Error con ${dx.codigo}:`, error);
        }
        
        await esperar(1000);
    }
    
    console.log('\n✨ Proceso completado');
    console.log('💾 Para guardar: guardarRegistro() o presiona Shift+A');
}

// FUNCIÓN PARA INGRESAR UN DIAGNÓSTICO
async function ingresarDiagnostico(diagnostico) {
    // 1. Agregar nueva fila con Shift+1
    console.log('   → Agregando nueva fila...');
    const gridview = document.querySelector('[id*="gridview-"]');
    if (!gridview) {
        throw new Error('No se encontró el gridview');
    }
    
    gridview.focus();
    const shift1Event = new KeyboardEvent('keydown', {
        key: '1', keyCode: 49, which: 49, code: 'Digit1',
        shiftKey: true, bubbles: true, cancelable: true
    });
    gridview.dispatchEvent(shift1Event);
    await esperar(1000);
    
    // 2. Ingresar código CIE-10
    console.log(`   → Ingresando código: ${diagnostico.codigo}`);
    const input = document.activeElement;
    if (input && input.tagName === 'INPUT') {
        input.value = diagnostico.codigo;
        ['input', 'keyup', 'change'].forEach(eventType => {
            input.dispatchEvent(new Event(eventType, { bubbles: true }));
        });
        
        const lastChar = diagnostico.codigo[diagnostico.codigo.length - 1];
        const keyupEvent = new KeyboardEvent('keyup', {
            key: lastChar, keyCode: lastChar.charCodeAt(0), bubbles: true
        });
        input.dispatchEvent(keyupEvent);
    }
    await esperar(2000);
    
    // 3. Seleccionar de la lista (Enter)
    console.log('   → Seleccionando de la lista...');
    const enterEvent = new KeyboardEvent('keydown', {
        key: 'Enter', keyCode: 13, which: 13, bubbles: true
    });
    document.activeElement.dispatchEvent(enterEvent);
    await esperar(1000);
    
    // 4. Ingresar tipo de diagnóstico
    console.log(`   → Ingresando tipo: ${diagnostico.tipo}`);
    const tablaDiagnosticos = document.querySelector('[id*="gridpanel"]');
    if (tablaDiagnosticos) {
        const filas = tablaDiagnosticos.querySelectorAll('tr.x-grid-row, tr.x-grid3-row');
        const ultimaFila = filas[filas.length - 1];
        
        if (ultimaFila) {
            const celdaTipo = ultimaFila.cells[4];
            const dblclick = new MouseEvent('dblclick', {
                bubbles: true, cancelable: true, view: window
            });
            celdaTipo.dispatchEvent(dblclick);
            await esperar(500);
            
            if (document.activeElement.tagName === 'INPUT') {
                document.activeElement.value = diagnostico.tipo;
                document.activeElement.dispatchEvent(new Event('change', { bubbles: true }));
                document.activeElement.dispatchEvent(enterEvent);
            }
        }
    }
    await esperar(1000);
    
    // 5. Si hay valor LAB, ingresarlo
    if (diagnostico.lab) {
        console.log(`   → Ingresando LAB: ${diagnostico.lab}`);
        const shiftZEvent = new KeyboardEvent('keydown', {
            key: 'Z', keyCode: 90, which: 90, code: 'KeyZ',
            shiftKey: true, bubbles: true, cancelable: true
        });
        document.body.dispatchEvent(shiftZEvent);
        await esperar(1500);
        
        const labInput = document.activeElement;
        if (labInput && labInput.tagName === 'INPUT') {
            labInput.value = diagnostico.lab;
            ['input', 'keyup', 'change'].forEach(eventType => {
                labInput.dispatchEvent(new Event(eventType, { bubbles: true }));
            });
            await esperar(500);
            labInput.dispatchEvent(enterEvent);
        }
        await esperar(1000);
    }
}

// FUNCIÓN AUXILIAR PARA ESPERAR
function esperar(ms) {
    return new Promise(resolve => setTimeout(resolve, ms));
}

// FUNCIÓN PARA GUARDAR EL REGISTRO
function guardarRegistro() {
    console.log('💾 Guardando registro...');
    const saveEvent = new KeyboardEvent('keydown', {
        key: 'A', keyCode: 65, which: 65,
        shiftKey: true, bubbles: true
    });
    document.body.dispatchEvent(saveEvent);
}

// FUNCIONES DE VERIFICACIÓN
function verificarElementos() {
    const gridview = !!document.querySelector('[id*="gridview-"]');
    const gridpanel = !!document.querySelector('[id*="gridpanel"]');
    const filas = document.querySelectorAll('tr.x-grid-row, tr.x-grid3-row').length;
    
    console.log('🔍 Verificación de elementos:');
    console.log(`   • GridView presente: ${gridview ? '✓' : '✗'}`);
    console.log(`   • GridPanel presente: ${gridpanel ? '✓' : '✗'}`);
    console.log(`   • Filas en tabla: ${filas}`);
    
    return gridview && gridpanel;
}

// EJEMPLOS DE CONFIGURACIÓN PREDEFINIDA
function cargarEjemplo1() {
    diagnosticos = [
        { codigo: "I10X", tipo: "D", lab: "1" },
        { codigo: "M542", tipo: "D", lab: null },
        { codigo: "R51X", tipo: "D", lab: null }
    ];
    console.log('✅ Ejemplo 1 cargado');
}

function cargarEjemplo2() {
    diagnosticos = [
        { codigo: "M545", tipo: "D", lab: "dnt" },
        { codigo: "L509", tipo: "D", lab: "2" }
    ];
    console.log('✅ Ejemplo 2 cargado');
}

function cargarLaboratorio() {
    diagnosticos = [
        { codigo: "82270", tipo: "D", lab: null },
        { codigo: "82270", tipo: "D", lab: "N" },
        { codigo: "99402.08", tipo: "D", lab: "1" }
    ];
    console.log('✅ Diagnósticos de laboratorio cargados');
}

function cargarTrigliceridos() {
    diagnosticos = [
        { codigo: "84152", tipo: "D", lab: null },
        { codigo: "84152", tipo: "D", lab: "N" },
        { codigo: "99402.08", tipo: "D", lab: "1" }
    ];
    console.log('✅ Diagnósticos con triglicéridos cargados');
}

// FUNCIÓN PARA AGREGAR UN DIAGNÓSTICO INDIVIDUAL
function agregarDiagnostico(codigo, tipo = 'D', lab = null) {
    diagnosticos.push({ codigo, tipo, lab });
    console.log(`✅ Diagnóstico ${codigo} agregado`);
}

// FUNCIÓN PARA LIMPIAR DIAGNÓSTICOS
function limpiarDiagnosticos() {
    diagnosticos = [];
    console.log('🗑️ Lista de diagnósticos limpiada');
}

// FUNCIÓN PARA VER DIAGNÓSTICOS ACTUALES
function verDiagnosticos() {
    if (diagnosticos.length === 0) {
        console.log('📋 No hay diagnósticos configurados');
        return;
    }
    
    console.log('📋 Diagnósticos configurados:');
    diagnosticos.forEach((dx, i) => {
        const labInfo = dx.lab ? ` | LAB: ${dx.lab}` : '';
        console.log(`   ${i + 1}. ${dx.codigo} - Tipo: ${dx.tipo}${labInfo}`);
    });
}

// INSTRUCCIONES DE USO
console.log(`
╔════════════════════════════════════════════════════════════╗
║         SCRIPT PERSONALIZABLE HIS-MINSA v3.0               ║
╠════════════════════════════════════════════════════════════╣
║                                                            ║
║ COMANDOS DISPONIBLES:                                      ║
║                                                            ║
║ VERIFICACIÓN:                                              ║
║ • verificarElementos() - Verifica elementos de la página  ║
║                                                            ║
║ CARGAR EJEMPLOS PREDEFINIDOS:                              ║
║ • cargarEjemplo1() - Hipertensión, Cervicalgia, Cefalea  ║
║ • cargarEjemplo2() - Lumbago, Urticaria                  ║
║ • cargarLaboratorio() - Códigos 82270 con LAB            ║
║ • cargarTrigliceridos() - Códigos 84152 con LAB          ║
║                                                            ║
║ GESTIÓN DE DIAGNÓSTICOS:                                   ║
║ • verDiagnosticos() - Ver lista actual                    ║
║ • agregarDiagnostico(codigo, tipo, lab) - Agregar uno    ║
║ • limpiarDiagnosticos() - Limpiar lista                   ║
║                                                            ║
║ EJECUCIÓN:                                                 ║
║ • ingresarDiagnosticos() - Ingresar todos                 ║
║ • guardarRegistro() - Guardar (Shift+A)                   ║
║                                                            ║
║ EJEMPLO DE USO:                                            ║
║ 1. cargarLaboratorio()                                     ║
║ 2. ingresarDiagnosticos()                                  ║
║ 3. guardarRegistro()                                       ║
║                                                            ║
║ PERSONALIZAR:                                              ║
║ limpiarDiagnosticos();                                     ║
║ agregarDiagnostico("I10X", "D", "1");                    ║
║ agregarDiagnostico("M542", "D");                         ║
║ verDiagnosticos();                                         ║
║ ingresarDiagnosticos();                                    ║
║                                                            ║
╚════════════════════════════════════════════════════════════╝
`);