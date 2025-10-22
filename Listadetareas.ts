import * as readline from 'readline';

interface Tarea {
    tarea: string;
    descripcion: string;
    dificultad: 'baja' | 'media' | 'alta';
    fechaCreacion: string;
}

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

function input(question: string): Promise<string> {
    return new Promise((resolve) => {
        rl.question(question, (answer) => {
            resolve(answer);
        });
    });
}

let tareas: Tarea[] = [];
let tareaCompletada: Tarea[] = [];

async function agregarTarea(): Promise<void> {
    const tarea: string = await input("Ingrese la tarea que desea agregar: ");
    const descripcion: string = await input("Ingrese la descripción de la tarea: ");
    let dificultadInput: string = await input("Ingrese la dificultad de la tarea (baja/media/alta): ");

    let dificultad: Tarea['dificultad'] = 'media';
    if (dificultadInput === 'baja' || dificultadInput === 'media' || dificultadInput === 'alta') {
        dificultad = dificultadInput;
    } else {
        console.log("Dificultad inválida. Se asignará 'media' por defecto.");
    }

    const fechaCreacion: string = new Date().toISOString().split("T")[0];

    const nuevaTarea: Tarea = {
        tarea,
        descripcion,
        dificultad,
        fechaCreacion
    };

    tareas.push(nuevaTarea);
    console.log(`Tarea "${tarea}" agregada a la lista.`);
}

async function mostrarTareas(): Promise<void> {
    if (tareas.length === 0) {
        console.log("No hay tareas en la lista.");
        return;
    }
    console.log("\n--- Tareas pendientes ---");
    tareas.forEach((tarea, index) => {
        console.log(`${index + 1}. ${tarea.tarea} - ${tarea.descripcion} [${tarea.dificultad}] (Creada: ${tarea.fechaCreacion})`);
    });
    console.log("--------------------------");
}

async function completarTarea(): Promise<void> {
    if (tareas.length === 0) {
        console.log("No hay tareas para completar.");
        return;
    }
    await mostrarTareas();
    const indiceStr: string = await input("Ingrese el número de la tarea que ha completado: ");
    const index: number = parseInt(indiceStr) - 1;

    if (index >= 0 && index < tareas.length) {
        const tareaCompletadaItem: Tarea = tareas.splice(index, 1)[0];
        tareaCompletada.push(tareaCompletadaItem);
        console.log(`Tarea "${tareaCompletadaItem.tarea}" marcada como completada.`);
    } else {
        console.log("Número de tarea inválido.");
    }
}

async function mostrarTareasCompletadas(): Promise<void> {
    if (tareaCompletada.length === 0) {
        console.log("No hay tareas completadas.");
        return;
    }
    console.log("\n--- Tareas completadas ---");
    tareaCompletada.forEach((tarea, index) => {
        console.log(`${index + 1}. ${tarea.tarea} - ${tarea.descripcion} [${tarea.dificultad}] (Creada: ${tarea.fechaCreacion})`);
    });
    console.log("--------------------------");
}

async function main(): Promise<void> {
    while (true) {
        console.log("\n--- Opciones ---");
        console.log("1. Agregar tarea");
        console.log("2. Mostrar tareas pendientes");
        console.log("3. Completar tarea");
        console.log("4. Mostrar tareas completadas");
        console.log("5. Salir");
        console.log("----------------");

        const opcion: string = await input("Seleccione una opción: ");

        switch (opcion) {
            case "1":
                await agregarTarea();
                break;
            case "2":
                await mostrarTareas();
                break;
            case "3":
                await completarTarea();
                break;
            case "4":
                await mostrarTareasCompletadas();
                break;
            case "5":
                console.log("Saliendo...");
                rl.close();
                return;
            default:
                console.log("Opción inválida. Intente de nuevo.");
        }
    }
}

main();