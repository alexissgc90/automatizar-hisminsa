// Script simplificado para ingresar diagnósticos desde JSON
// Pega este script en la consola del navegador cuando estés en HIS-MINSA

// FUNCIÓN PRINCIPAL - Llámala con los datos del paciente
async function ingresarPacienteJSON(pacienteData) {
    console.log('🏥 HIS-MINSA - Ingreso automático de diagnósticos');
    console.log('👤 Paciente:', pacienteData.nombre);
    console.log('📋 DNI:', pacienteData.dni);
    console.log('📊 Total diagnósticos:', pacienteData.diagnosticos.length);
    
    // Confirmar antes de proceder
    if (!confirm(`¿Ingresar ${pacienteData.diagnosticos.length} diagnósticos para ${pacienteData.nombre}?`)) {
        console.log('❌ Operación cancelada');
        return;
    }
    
    // Ingresar cada diagnóstico
    for (let i = 0; i < pacienteData.diagnosticos.length; i++) {
        const dx = pacienteData.diagnosticos[i];
        console.log(`\n[${i + 1}/${pacienteData.diagnosticos.length}] ${dx.codigo} - ${dx.descripcion}`);
        
        try {
            // Agregar nueva fila
            await agregarFila();
            
            // Ingresar código
            await ingresarCodigo(dx.codigo);
            
            // Seleccionar de lista
            await seleccionarDeLista();
            
            // Ingresar tipo
            await ingresarTipo(dx.tipo || 'D');
            
            // Ingresar LAB si existe
            if (dx.lab) {
                await ingresarLAB(dx.lab);
            }
            
            console.log('✅ Completado');
        } catch (error) {
            console.error('❌ Error:', error.message);
        }
    }
    
    console.log('\n✨ Todos los diagnósticos ingresados');
    console.log('💾 Usa guardarRegistro() para guardar');
}

// FUNCIONES AUXILIARES
async function agregarFila() {
    const gridview = document.querySelector('[id*="gridview-"]');
    if (!gridview) throw new Error('GridView no encontrado');
    
    gridview.focus();
    gridview.dispatchEvent(new KeyboardEvent('keydown', {
        key: '1', keyCode: 49, shiftKey: true, bubbles: true
    }));
    await esperar(1000);
}

async function ingresarCodigo(codigo) {
    const input = document.activeElement;
    if (input?.tagName !== 'INPUT') throw new Error('Campo de entrada no activo');
    
    input.value = codigo;
    ['input', 'keyup', 'change'].forEach(evt => 
        input.dispatchEvent(new Event(evt, { bubbles: true }))
    );
    await esperar(2000);
}

async function seleccionarDeLista() {
    document.activeElement.dispatchEvent(new KeyboardEvent('keydown', {
        key: 'Enter', keyCode: 13, bubbles: true
    }));
    await esperar(1000);
}

async function ingresarTipo(tipo) {
    const tabla = document.querySelector('[id*="gridpanel"]');
    const filas = tabla?.querySelectorAll('tr.x-grid-row, tr.x-grid3-row');
    const ultimaFila = filas?.[filas.length - 1];
    
    if (ultimaFila) {
        ultimaFila.cells[4].dispatchEvent(new MouseEvent('dblclick', { bubbles: true }));
        await esperar(500);
        
        if (document.activeElement.tagName === 'INPUT') {
            document.activeElement.value = tipo;
            document.activeElement.dispatchEvent(new Event('change', { bubbles: true }));
            document.activeElement.dispatchEvent(new KeyboardEvent('keydown', {
                key: 'Enter', keyCode: 13, bubbles: true
            }));
        }
    }
    await esperar(1000);
}

async function ingresarLAB(valor) {
    // Shift+Z para ir al campo LAB
    document.body.dispatchEvent(new KeyboardEvent('keydown', {
        key: 'Z', keyCode: 90, shiftKey: true, bubbles: true
    }));
    await esperar(1500);
    
    const input = document.activeElement;
    if (input?.tagName === 'INPUT') {
        input.value = valor;
        ['input', 'keyup', 'change'].forEach(evt => 
            input.dispatchEvent(new Event(evt, { bubbles: true }))
        );
        await esperar(500);
        input.dispatchEvent(new KeyboardEvent('keydown', {
            key: 'Enter', keyCode: 13, bubbles: true
        }));
    }
    await esperar(1000);
}

function esperar(ms) {
    return new Promise(resolve => setTimeout(resolve, ms));
}

function guardarRegistro() {
    document.body.dispatchEvent(new KeyboardEvent('keydown', {
        key: 'A', keyCode: 65, shiftKey: true, bubbles: true
    }));
    console.log('💾 Guardando...');
}

// EJEMPLO DE USO
const ejemploPaciente = {
    dni: "27412783",
    nombre: "VERBELINA AYALA SIGUEÑAS",
    edad: "82",
    diagnosticos: [
        {
            codigo: "I10X",
            descripcion: "Hipertension Esencial (Primaria)",
            tipo: "D",
            lab: "1"
        },
        {
            codigo: "M542",
            descripcion: "Cervicalgia",
            tipo: "D"
        },
        {
            codigo: "R51X",
            descripcion: "Cefalea",
            tipo: "D"
        }
    ]
};

// FUNCIÓN PARA CARGAR DESDE ARCHIVO JSON
async function cargarDesdeArchivo() {
    const input = document.createElement('input');
    input.type = 'file';
    input.accept = '.json';
    
    input.onchange = async (e) => {
        const file = e.target.files[0];
        if (!file) return;
        
        try {
            const text = await file.text();
            const data = JSON.parse(text);
            
            console.log('📁 Archivo cargado:', file.name);
            
            // Detectar formato
            if (data.pacientes && Array.isArray(data.pacientes)) {
                console.log(`📊 ${data.pacientes.length} pacientes encontrados`);
                
                // Mostrar lista de pacientes
                data.pacientes.forEach((p, i) => {
                    console.log(`${i + 1}. ${p.dni} - ${p.nombre}`);
                });
                
                const num = prompt('Ingresa el número del paciente a procesar:');
                if (num && data.pacientes[num - 1]) {
                    await ingresarPacienteJSON(data.pacientes[num - 1]);
                }
            } else {
                // Formato de un solo paciente
                await ingresarPacienteJSON(data);
            }
        } catch (error) {
            console.error('❌ Error procesando archivo:', error);
        }
    };
    
    input.click();
}

// MOSTRAR INSTRUCCIONES
console.log(`
╔═══════════════════════════════════════════════════════════════╗
║              INGRESO AUTOMÁTICO HIS-MINSA v2.0                ║
╠═══════════════════════════════════════════════════════════════╣
║                                                               ║
║ ANTES DE USAR:                                                ║
║ 1. Ingresa manualmente el DÍA y DNI del paciente            ║
║ 2. Presiona TAB para cargar los datos                        ║
║ 3. Espera que se carguen los datos del paciente             ║
║                                                               ║
║ COMANDOS DISPONIBLES:                                         ║
║                                                               ║
║ • ingresarPacienteJSON(ejemploPaciente)                      ║
║   → Ingresa el paciente de ejemplo                           ║
║                                                               ║
║ • cargarDesdeArchivo()                                        ║
║   → Carga un archivo JSON y te permite elegir paciente       ║
║                                                               ║
║ • guardarRegistro()                                           ║
║   → Guarda el registro actual (Shift+A)                      ║
║                                                               ║
║ FORMATO JSON ESPERADO:                                        ║
║ {                                                             ║
║   "dni": "12345678",                                         ║
║   "nombre": "NOMBRE PACIENTE",                               ║
║   "diagnosticos": [                                          ║
║     {                                                        ║
║       "codigo": "I10X",                                      ║
║       "descripcion": "Hipertension",                         ║
║       "tipo": "D",                                           ║
║       "lab": "1"  // opcional                               ║
║     }                                                        ║
║   ]                                                          ║
║ }                                                            ║
║                                                               ║
╚═══════════════════════════════════════════════════════════════╝
`);