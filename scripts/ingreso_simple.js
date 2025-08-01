// Script Simple para Ingreso de Diagnósticos HIS-MINSA
// =====================================================
// Modifica los diagnósticos según tus necesidades y ejecuta en la consola

async function ingresarDiagnosticosEspecificos() {
    // MODIFICA ESTOS DIAGNÓSTICOS SEGÚN TU NECESIDAD
    const diagnosticos = [
        {
            codigo: "84152",
            tipo: "D",
            lab: null  // Sin LAB
        },
        {
            codigo: "84152", 
            tipo: "D",
            lab: "N"  // LAB = N
        },
        {
            codigo: "99402.08",
            tipo: "D",
            lab: "1"  // LAB = 1
        }
    ];

    console.log('🚀 Iniciando ingreso de ' + diagnosticos.length + ' diagnósticos...');
    
    for (let i = 0; i < diagnosticos.length; i++) {
        const dx = diagnosticos[i];
        console.log(`\n📍 Diagnóstico ${i + 1}/${diagnosticos.length}: ${dx.codigo}`);
        
        try {
            // 1. Agregar nueva fila (Shift+1)
            const gridview = document.querySelector('[id*="gridview-"]');
            gridview.focus();
            gridview.dispatchEvent(new KeyboardEvent('keydown', {
                key: '1', keyCode: 49, shiftKey: true, bubbles: true
            }));
            await new Promise(r => setTimeout(r, 1000));
            
            // 2. Ingresar código
            document.activeElement.value = dx.codigo;
            ['input', 'keyup', 'change'].forEach(evt => 
                document.activeElement.dispatchEvent(new Event(evt, { bubbles: true }))
            );
            await new Promise(r => setTimeout(r, 2000));
            
            // 3. Seleccionar de lista (Enter)
            document.activeElement.dispatchEvent(new KeyboardEvent('keydown', {
                key: 'Enter', keyCode: 13, bubbles: true
            }));
            await new Promise(r => setTimeout(r, 1000));
            
            // 4. Ingresar tipo de diagnóstico
            const tabla = document.querySelector('[id*="gridpanel"]');
            const filas = tabla.querySelectorAll('tr.x-grid-row, tr.x-grid3-row');
            const ultimaFila = filas[filas.length - 1];
            ultimaFila.cells[4].dispatchEvent(new MouseEvent('dblclick', { bubbles: true }));
            await new Promise(r => setTimeout(r, 500));
            
            document.activeElement.value = dx.tipo;
            document.activeElement.dispatchEvent(new Event('change', { bubbles: true }));
            document.activeElement.dispatchEvent(new KeyboardEvent('keydown', {
                key: 'Enter', keyCode: 13, bubbles: true
            }));
            await new Promise(r => setTimeout(r, 1000));
            
            // 5. Si hay LAB, ingresarlo
            if (dx.lab) {
                console.log(`   → Ingresando LAB: ${dx.lab}`);
                document.body.dispatchEvent(new KeyboardEvent('keydown', {
                    key: 'Z', keyCode: 90, shiftKey: true, bubbles: true
                }));
                await new Promise(r => setTimeout(r, 1500));
                
                document.activeElement.value = dx.lab;
                ['input', 'keyup', 'change'].forEach(evt => 
                    document.activeElement.dispatchEvent(new Event(evt, { bubbles: true }))
                );
                await new Promise(r => setTimeout(r, 500));
                document.activeElement.dispatchEvent(new KeyboardEvent('keydown', {
                    key: 'Enter', keyCode: 13, bubbles: true
                }));
                await new Promise(r => setTimeout(r, 1000));
            }
            
            console.log(`✅ ${dx.codigo} ingresado` + (dx.lab ? ` con LAB=${dx.lab}` : ''));
            
        } catch (error) {
            console.error(`❌ Error con ${dx.codigo}:`, error);
        }
    }
    
    console.log('\n✨ Proceso completado');
    console.log('💾 Para guardar: guardarRegistro() o presiona Shift+A');
}

// Función para guardar
function guardarRegistro() {
    document.body.dispatchEvent(new KeyboardEvent('keydown', {
        key: 'A', keyCode: 65, shiftKey: true, bubbles: true
    }));
    console.log('💾 Guardando registro...');
}

// Función de verificación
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

// INSTRUCCIONES
console.log(`
╔═══════════════════════════════════════════════════════════════╗
║              INGRESO SIMPLE DE DIAGNÓSTICOS                   ║
╠═══════════════════════════════════════════════════════════════╣
║                                                               ║
║ PASOS:                                                        ║
║ 1. Modifica el array 'diagnosticos' con tus códigos         ║
║ 2. Ejecuta: ingresarDiagnosticosEspecificos()               ║
║ 3. Para guardar: guardarRegistro()                           ║
║                                                               ║
║ VERIFICAR ELEMENTOS:                                          ║
║ • verificarElementos()                                        ║
║                                                               ║
╚═══════════════════════════════════════════════════════════════╝
`);

// Ejecutar automáticamente
ingresarDiagnosticosEspecificos();