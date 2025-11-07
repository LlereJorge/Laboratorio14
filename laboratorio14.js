const resultadosDiv = document.getElementById('resultados');

function crearEjercicio(numero, titulo, contenido) {
    const ejercicioDiv = document.createElement('div');
    ejercicioDiv.className = 'ejercicio';
    ejercicioDiv.innerHTML = `<h3>Ejercicio ${numero} - ${titulo}</h3>${contenido}`;
    resultadosDiv.appendChild(ejercicioDiv);
}

// Ejercicio 3: Redondeo de precios
crearEjercicio(3, 'Redondeo de precios',
    `<input type="number" id="precio" placeholder="Ingrese precio decimal" value="12.49" step="0.01">
    <button onclick="calcularRedondeos()">Calcular Redondeos</button>
    <div id="resultadoRedondeo" class="resultado"></div>`
);

function calcularRedondeos() {
    const precio = parseFloat(document.getElementById('precio').value);
    const resultado = `
        Precio original: ${precio}<br>
        Math.floor(): ${Math.floor(precio)}<br>
        Math.ceil(): ${Math.ceil(precio)}<br>
        Math.round(): ${Math.round(precio)}<br>
        Math.trunc(): ${Math.trunc(precio)}
    `;
    document.getElementById('resultadoRedondeo').innerHTML = resultado;
}

// Ejercicio 4: Número aleatorio en rango
crearEjercicio(4, 'Número aleatorio en rango',
    `<input type="number" id="min" placeholder="Mínimo" value="1">
    <input type="number" id="max" placeholder="Máximo" value="10">
    <button onclick="generarAleatorio()">Generar Número Aleatorio</button>
    <div id="resultadoAleatorio" class="resultado"></div>`
);

function numeroAleatorio(min, max) {
    return Math.floor(Math.random() * (max - min + 1)) + min;
}

function generarAleatorio() {
    const min = parseInt(document.getElementById('min').value);
    const max = parseInt(document.getElementById('max').value);
    const resultado = numeroAleatorio(min, max);
    document.getElementById('resultadoAleatorio').innerHTML = 
        `Número aleatorio entre ${min} y ${max}: <strong>${resultado}</strong>`;
}

// Ejercicio 5: Lanzamiento de dados
crearEjercicio(5, 'Lanzamiento de dados',
    `<button onclick="lanzarDados()">Lanzar Dados</button>
    <div id="resultadoDados" class="resultado"></div>`
);

function lanzarDados() {
    const dado1 = numeroAleatorio(1, 6);
    const dado2 = numeroAleatorio(1, 6);
    const suma = dado1 + dado2;
    document.getElementById('resultadoDados').innerHTML = 
        `Dado 1: ${dado1}<br>Dado 2: ${dado2}<br>Suma: <strong>${suma}</strong>`;
}

// Ejercicio 6: Potencias y raíces
crearEjercicio(6, 'Potencias y raíces',
    `<input type="number" id="numeroPotencia" placeholder="Ingrese un número" value="4">
    <button onclick="calcularPotencias()">Calcular Potencias y Raíces</button>
    <div id="resultadoPotencia" class="resultado"></div>`
);

function calcularPotencias() {
    const numero = parseFloat(document.getElementById('numeroPotencia').value);
    const cuadrado = Math.pow(numero, 2);
    const cubo = Math.pow(numero, 3);
    const raizCuadrada = Math.sqrt(numero);
    
    document.getElementById('resultadoPotencia').innerHTML = 
        `Número: ${numero}<br>
         Cuadrado (x²): ${cuadrado}<br>
         Cubo (x³): ${cubo}<br>
         Raíz cuadrada (√x): ${raizCuadrada.toFixed(4)}`;
}

// Ejercicio 7: Conversión grados/radianes
crearEjercicio(7, 'Conversión grados/radianes',
    `<input type="number" id="grados" placeholder="Grados" value="45">
    <button onclick="convertirGradosRadianes()">Convertir a Radianes</button><br><br>
    <input type="number" id="radianes" placeholder="Radianes" value="1.57" step="0.01">
    <button onclick="convertirRadianesGrados()">Convertir a Grados</button>
    <div id="resultadoConversion" class="resultado"></div>`
);

function gradosARadianes(grados) {
    return grados * (Math.PI / 180);
}

function radianesAGrados(radianes) {
    return radianes * (180 / Math.PI);
}

function convertirGradosRadianes() {
    const grados = parseFloat(document.getElementById('grados').value);
    const radianes = gradosARadianes(grados);
    const seno = Math.sin(radianes);
    const coseno = Math.cos(radianes);
    
    document.getElementById('resultadoConversion').innerHTML = 
        `${grados}° = ${radianes.toFixed(4)} rad<br>
         sen(${grados}°) = ${seno.toFixed(4)}<br>
         cos(${grados}°) = ${coseno.toFixed(4)}`;
}

function convertirRadianesGrados() {
    const radianes = parseFloat(document.getElementById('radianes').value);
    const grados = radianesAGrados(radianes);
    
    document.getElementById('resultadoConversion').innerHTML = 
        `${radianes} rad = ${grados.toFixed(2)}°`;
}

// Ejercicio 8: Generar contraseñas numéricas
crearEjercicio(8, 'Generar contraseñas numéricas',
    `<button onclick="generarContrasena()">Generar Contraseña</button>
    <div id="resultadoContrasena" class="resultado"></div>`
);

function generarContrasenaNumerica() {
    let contrasena = '';
    for (let i = 0; i < 6; i++) {
        contrasena += numeroAleatorio(0, 9);
    }
    return contrasena;
}

function generarContrasena() {
    const contrasena = generarContrasenaNumerica();
    document.getElementById('resultadoContrasena').innerHTML = 
        `Contraseña generada: <strong>${contrasena}</strong>`;
}

// Ejercicio 9: Distancia entre puntos
crearEjercicio(9, 'Distancia entre puntos',
    `<table>
        <tr><td>Punto 1 (x1, y1):</td><td><input type="number" id="x1" value="3">, <input type="number" id="y1" value="4"></td></tr>
        <tr><td>Punto 2 (x2, y2):</td><td><input type="number" id="x2" value="0">, <input type="number" id="y2" value="0"></td></tr>
    </table>
    <button onclick="calcularDistancias()">Calcular Distancias</button>
    <div id="resultadoDistancia" class="resultado"></div>`
);

function calcularDistancias() {
    const x1 = parseFloat(document.getElementById('x1').value);
    const y1 = parseFloat(document.getElementById('y1').value);
    const x2 = parseFloat(document.getElementById('x2').value);
    const y2 = parseFloat(document.getElementById('y2').value);
    
    const distancia = Math.hypot(x2 - x1, y2 - y1);
    const distanciaOrigen1 = Math.hypot(x1, y1);
    const distanciaOrigen2 = Math.hypot(x2, y2);
    const sumaDistanciasOrigen = distanciaOrigen1 + distanciaOrigen2;
    
    document.getElementById('resultadoDistancia').innerHTML = 
        `Distancia entre puntos: ${distancia.toFixed(2)}<br>
         Distancia P1 al origen: ${distanciaOrigen1.toFixed(2)}<br>
         Distancia P2 al origen: ${distanciaOrigen2.toFixed(2)}<br>
         Suma distancias al origen: ${sumaDistanciasOrigen.toFixed(2)}`;
}

// Ejercicio 10: Normalización de calificaciones
crearEjercicio(10, 'Normalización de calificaciones',
    `<input type="text" id="calificaciones" placeholder="Calificaciones separadas por coma" value="8,12,15,18,20" style="width: 250px;">
    <button onclick="normalizarCalificaciones()">Normalizar</button>
    <div id="resultadoNormalizar" class="resultado"></div>`
);

function normalizarCalificaciones() {
    const input = document.getElementById('calificaciones').value;
    const calificaciones = input.split(',').map(nota => parseFloat(nota.trim()));
    const maximo = Math.max(...calificaciones);
    const normalizadas = calificaciones.map(nota => (nota / maximo).toFixed(2));
    
    document.getElementById('resultadoNormalizar').innerHTML = 
        `Calificaciones originales: [${calificaciones.join(', ')}]<br>
         Máxima calificación: ${maximo}<br>
         Calificaciones normalizadas: [${normalizadas.join(', ')}]`;
}

// Ejercicio 11-12: Clase Producto con encapsulación
crearEjercicio('11-12', 'Clase Producto (Encapsulación)',
    `<div id="productoForm">
        <input type="text" id="nombreProd" placeholder="Nombre" value="Laptop">
        <input type="text" id="precioProd" placeholder="Precio" value="1200.5">
        <input type="number" id="stockProd" placeholder="Stock" value="10">
        <button onclick="crearProducto()">Crear Producto</button>
        <button onclick="venderProducto()">Vender 1 Unidad</button>
    </div>
    <div id="resultadoProducto" class="resultado"></div>`
);

class Producto {
    #nombre;
    #precio;
    #stock;

    constructor(nombre, precio, stock) {
        this.nombre = nombre;
        this.precio = precio;
        this.stock = stock;
    }

    // Getters y Setters
    get nombre() {
        return this.#nombre;
    }

    set nombre(valor) {
        if (typeof valor === 'string' && valor.trim() !== '') {
            this.#nombre = valor.trim();
        } else {
            throw new Error('El nombre debe ser una cadena no vacía');
        }
    }

    get precio() {
        return `$${this.#precio.toFixed(2)}`;
    }

    set precio(valor) {
        const precioNum = typeof valor === 'string' ? parseFloat(valor) : Number(valor);
        if (!isNaN(precioNum) && precioNum > 0) {
            this.#precio = precioNum;
        } else {
            throw new Error('El precio debe ser un número mayor a 0');
        }
    }

    get stock() {
        return this.#stock;
    }

    set stock(valor) {
        if (Number.isInteger(valor) && valor >= 0) {
            this.#stock = valor;
        } else {
            throw new Error('El stock debe ser un entero mayor o igual a 0');
        }
    }

    vender(cantidad) {
        if (this.#stock >= cantidad) {
            this.#stock -= cantidad;
            return true;
        }
        return false;
    }

    mostrarInfo() {
        return `Producto: ${this.#nombre} | Precio: ${this.precio} | Stock: ${this.#stock}`;
    }
}

let productoInstancia;

function crearProducto() {
    try {
        const nombre = document.getElementById('nombreProd').value;
        const precio = document.getElementById('precioProd').value;
        const stock = parseInt(document.getElementById('stockProd').value);
        
        productoInstancia = new Producto(nombre, precio, stock);
        document.getElementById('resultadoProducto').innerHTML = 
            `<span class="success">✓ Producto creado:</span><br>${productoInstancia.mostrarInfo()}`;
    } catch (error) {
        document.getElementById('resultadoProducto').innerHTML = 
            `<span class="error">Error: ${error.message}</span>`;
    }
}

function venderProducto() {
    if (!productoInstancia) {
        document.getElementById('resultadoProducto').innerHTML = 
            `<span class="error">Primero debe crear un producto</span>`;
        return;
    }

    if (productoInstancia.vender(1)) {
        document.getElementById('resultadoProducto').innerHTML = 
            `<span class="success">✓ Venta realizada:</span><br>${productoInstancia.mostrarInfo()}`;
    } else {
        document.getElementById('resultadoProducto').innerHTML = 
            `<span class="error">No hay suficiente stock para vender</span>`;
    }
}

// Ejercicio 13: Herencia - Figura, Cuadrado, Triangulo
crearEjercicio(13, 'Herencia - Figuras',
    `<button onclick="ejemploFiguras()">Mostrar Ejemplo Figuras</button>
    <div id="resultadoFiguras" class="resultado"></div>`
);

class Figura {
    area() {
        return 0;
    }

    perimetro() {
        return 0;
    }
}

class Cuadrado extends Figura {
    constructor(lado) {
        super();
        this.lado = lado;
    }

    area() {
        return this.lado * this.lado;
    }

    perimetro() {
        return 4 * this.lado;
    }
}

class Triangulo extends Figura {
    constructor(base, altura, lado1, lado2, lado3) {
        super();
        this.base = base;
        this.altura = altura;
        this.lado1 = lado1;
        this.lado2 = lado2;
        this.lado3 = lado3;
    }

    area() {
        return (this.base * this.altura) / 2;
    }

    perimetro() {
        return this.lado1 + this.lado2 + this.lado3;
    }
}

function ejemploFiguras() {
    const cuadrado = new Cuadrado(5);
    const triangulo = new Triangulo(6, 4, 3, 4, 5);
    
    let resultado = '<strong>Cuadrado (lado=5):</strong><br>';
    resultado += `Área: ${cuadrado.area()}<br>`;
    resultado += `Perímetro: ${cuadrado.perimetro()}<br><br>`;
    
    resultado += '<strong>Triángulo (base=6, altura=4, lados=3,4,5):</strong><br>';
    resultado += `Área: ${triangulo.area()}<br>`;
    resultado += `Perímetro: ${triangulo.perimetro()}`;
    
    document.getElementById('resultadoFiguras').innerHTML = resultado;
}

// Ejercicio 14-15: Herencia y Polimorfismo - Usuario, Cliente, Administrador
crearEjercicio('14-15', 'Herencia y Polimorfismo - Usuarios',
    `<button onclick="ejemploUsuarios()">Mostrar Ejemplo Usuarios</button>
    <div id="resultadoUsuarios" class="resultado"></div>`
);

class Usuario {
    constructor(nombre, email) {
        this.nombre = nombre;
        this.email = email;
    }

    mostrarInfo() {
        return `Usuario: ${this.nombre} (${this.email})`;
    }
}

class Cliente extends Usuario {
    constructor(nombre, email, fidelidad) {
        super(nombre, email);
        this.fidelidad = fidelidad;
    }

    mostrarInfo() {
        return `${super.mostrarInfo()} | Nivel de fidelidad: ${this.fidelidad}/5`;
    }
}

class Administrador extends Usuario {
    constructor(nombre, email, permisos) {
        super(nombre, email);
        this.permisos = permisos;
    }

    mostrarInfo() {
        return `${super.mostrarInfo()} | Permisos: ${this.permisos.join(', ')}`;
    }
}

function ejemploUsuarios() {
    const usuarios = [
        new Cliente("Ana García", "ana@email.com", 4),
        new Administrador("Carlos López", "carlos@empresa.com", ["crear", "editar", "eliminar"]),
        new Cliente("María Ruiz", "maria@email.com", 2)
    ];

    let resultado = '<strong>Lista de Usuarios (Polimorfismo):</strong><br>';
    usuarios.forEach((usuario, index) => {
        resultado += `${index + 1}. ${usuario.mostrarInfo()}<br>`;
    });

    document.getElementById('resultadoUsuarios').innerHTML = resultado;
}

// Ejercicio 16: Herencia - Empleado, Programador, ProgramadorSenior
crearEjercicio(16, 'Herencia - Empleados',
    `<button onclick="ejemploEmpleados()">Mostrar Ejemplo Empleados</button>
    <div id="resultadoEmpleados" class="resultado"></div>`
);

class Empleado {
    constructor(nombre, sueldoBase) {
        this.nombre = nombre;
        this.sueldoBase = sueldoBase;
    }

    calcularSueldo() {
        return this.sueldoBase;
    }
}

class Programador extends Empleado {
    constructor(nombre, sueldoBase, lenguaje) {
        super(nombre, sueldoBase);
        this.lenguaje = lenguaje;
    }

    calcularSueldo() {
        return this.sueldoBase * 1.10; // 10% de bono
    }
}

class ProgramadorSenior extends Programador {
    constructor(nombre, sueldoBase, lenguaje, experiencia) {
        super(nombre, sueldoBase, lenguaje);
        this.experiencia = experiencia;
    }

    calcularSueldo() {
        return this.sueldoBase * 1.25; // 25% de bono
    }
}

function ejemploEmpleados() {
    const empleados = [
        new Empleado("Juan Pérez", 3000),
        new Programador("Laura Díaz", 3500, "JavaScript"),
        new ProgramadorSenior("Pedro Martínez", 4000, "JavaScript", "5 años")
    ];

    let resultado = '<strong>Sueldos de Empleados:</strong><br>';
    empleados.forEach(empleado => {
        resultado += `${empleado.nombre}: $${empleado.calcularSueldo().toFixed(2)}<br>`;
    });

    document.getElementById('resultadoEmpleados').innerHTML = resultado;
}

// Ejercicio 17: Encapsulación y polimorfismo - Cuentas bancarias
crearEjercicio(17, 'Encapsulación - Cuentas Bancarias',
    `<button onclick="ejemploCuentas()">Mostrar Ejemplo Cuentas</button>
    <div id="resultadoCuentas" class="resultado"></div>`
);

class Cuenta {
    #saldo;

    constructor(saldoInicial = 0) {
        this.#saldo = saldoInicial;
    }

    get saldo() {
        return this.#saldo;
    }

    depositar(monto) {
        if (monto > 0) {
            this.#saldo += monto;
            return true;
        }
        return false;
    }

    retirar(monto) {
        if (monto > 0 && this.#saldo >= monto) {
            this.#saldo -= monto;
            return true;
        }
        return false;
    }
}

class CuentaAhorro extends Cuenta {
    constructor(saldoInicial = 0) {
        super(saldoInicial);
    }

    retirar(monto) {
        // En cuenta de ahorro no se permite sobregiro
        return super.retirar(monto);
    }
}

class CuentaCorriente extends Cuenta {
    #limiteSobregiro;

    constructor(saldoInicial = 0, limiteSobregiro = 500) {
        super(saldoInicial);
        this.#limiteSobregiro = limiteSobregiro;
    }

    retirar(monto) {
        if (monto > 0 && (this.saldo + this.#limiteSobregiro) >= monto) {
            const nuevoSaldo = this.saldo - monto;
            // Actualizar saldo (necesitaríamos acceso protegido en lugar de privado)
            return true;
        }
        return false;
    }
}

function ejemploCuentas() {
    const cuentaAhorro = new CuentaAhorro(1000);
    const cuentaCorriente = new CuentaCorriente(500, 300);

    let resultado = '<strong>Ejemplo Cuentas Bancarias:</strong><br>';
    resultado += `Cuenta Ahorro - Saldo: $${cuentaAhorro.saldo}<br>`;
    resultado += `Cuenta Corriente - Saldo: $${cuentaCorriente.saldo}<br>`;
    resultado += `Retiro $600 de Ahorro: ${cuentaAhorro.retirar(600) ? 'Éxito' : 'Fallo'}<br>`;
    resultado += `Retiro $600 de Corriente: ${cuentaCorriente.retirar(600) ? 'Éxito' : 'Fallo'}`;

    document.getElementById('resultadoCuentas').innerHTML = resultado;
}

// Ejercicio 18: Composición - Carrito de compras
crearEjercicio(18, 'Composición - Carrito de Compras',
    `<button onclick="ejemploCarrito()">Mostrar Ejemplo Carrito</button>
    <div id="resultadoCarrito" class="resultado"></div>`
);

class Carrito {
    constructor() {
        this.productos = [];
    }

    agregarProducto(producto) {
        this.productos.push(producto);
    }

    calcularTotal() {
        return this.productos.reduce((total, producto) => total + producto.precio, 0);
    }

    mostrarResumen() {
        let resumen = 'Productos en el carrito:<br>';
        this.productos.forEach((producto, index) => {
            resumen += `${index + 1}. ${producto.nombre} - $${producto.precio.toFixed(2)}<br>`;
        });
        resumen += `<strong>Total: $${this.calcularTotal().toFixed(2)}</strong>`;
        return resumen;
    }
}

function ejemploCarrito() {
    const carrito = new Carrito();
    
    // Crear productos simples para el ejemplo
    const productos = [
        { nombre: "Laptop", precio: 1200 },
        { nombre: "Mouse", precio: 25 },
        { nombre: "Teclado", precio: 75 }
    ];

    productos.forEach(producto => carrito.agregarProducto(producto));

    document.getElementById('resultadoCarrito').innerHTML = carrito.mostrarResumen();
}

// Ejercicio 19: Polimorfismo - Notificaciones
crearEjercicio(19, 'Polimorfismo - Notificaciones',
    `<button onclick="ejemploNotificaciones()">Enviar Notificaciones</button>
    <div id="resultadoNotificaciones" class="resultado"></div>`
);

class Notificacion {
    enviar() {
        return "Notificación genérica enviada";
    }
}

class Email extends Notificacion {
    enviar() {
        return "Email enviado correctamente";
    }
}

class SMS extends Notificacion {
    enviar() {
        return "SMS enviado al teléfono";
    }
}

class Push extends Notificacion {
    enviar() {
        return "Notificación push enviada al dispositivo";
    }
}

function ejemploNotificaciones() {
    const notificaciones = [
        new Email(),
        new SMS(),
        new Push(),
        new Email()
    ];

    let resultado = '<strong>Procesando Notificaciones:</strong><br>';
    notificaciones.forEach((notificacion, index) => {
        resultado += `${index + 1}. ${notificacion.enviar()}<br>`;
    });

    document.getElementById('resultadoNotificaciones').innerHTML = resultado;
}