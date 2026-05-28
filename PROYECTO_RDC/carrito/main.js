//CRACION DE CARRO DE COMPRAS CON LOCALSTORAGE
//CATALOGO DE PRODUCTOS 
const productos=[
    //robots
    {
        id:"tesla-01",
        titulo:"Optimus Gen 2",
        imagen:"https://elindependiente.mx/wp-content/uploads/2023/12/algo-3-13.jpg",
        categoria:{
            nombre:"tesla",
            id:"Producto tesla"
        },
        precio: 35000
    },
    {
        id:"tesla-02",
        titulo:"Optimus generacion 1",
        imagen:"https://img-new.cgtrader.com/items/3997929/980ddfdf81/tesla-optimus-gen-1-3d-model-980ddfdf81.webp",
        categoria:{
            nombre:"producto tesla",
            id:"portatiles"
        },
        precio: 150
    },
    {
        id:"tesla-04",
        titulo:"Dojo  Training Cloud",
        imagen:"https://img-new.cgtrader.com/items/3997929/980ddfdf81/tesla-optimus-gen-1-3d-model-980ddfdf81.webp",
        categoria:{
            nombre:"producto tesla",
            id:portatiles
        },
        precio:399900
    },
    
    // CELULARES 
    {
        id:"celulares-01",
        titulo:"iPhone 17 Pro Max 256GB | 5G | Chip Apple A19 Pro",
        imagen:"https://media.falabella.com/falabellaCO/73417533_1/w=1200,h=1200,fit=pad",
        categoria:{
            nombre:"celulares",
            id:"celulares"
        },
        precio: 6799900
    },
    {
        id:"celulares-02",
        titulo:"Celular Samsung Galaxy S26 Ultra 5g 512gb 12 Ram",
        imagen:"https://media.falabella.com/falabellaCO/152241156_01/w=1200,h=1200,fit=pad",
        categoria:{
            nombre:"celulares",
            id:"celulares"
        },
        precio:5349900
    },
    {
        id:"celulares-03",
        titulo:"Celular iPhone 13 128 GB 5G Negro Reacondicionado + Panel Solar",
        imagen:"https://media.falabella.com/falabellaCO/149061052_01/w=1200,h=1200,fit=pad",
        categoria:{
            nombre:"celulares",
            id:"celulares"
        },
        precio: 1519900

    },
    {
        id:"celulares-04",
        titulo:"Celular Xiaomi Poco X7 Pro 5G 512Gb 12Ram 50Mp Amarillo",
        imagen:"https://media.falabella.com/falabellaCO/139960305_01/w=1200,h=1200,fit=pad",
        categoria:{
            nombre:"celulares",
            id:"celulares"
        },
        precio:1639900

    },
    //accesorios
    {
        id:"accesorios-01",
        titulo:"Power Bank 4 en 1 20000 mAh con Cables Integrados y Pantalla LED",
        imagen:"https://media.falabella.com/falabellaCO/148490235_01/w=1200,h=1200,fit=pad",
        categoria:{
            nombre:"accesorios",
            id:"accesorios"
        },
        precio:113000

    },
    {
        id:"accesorios-02",
        titulo:"Estuche Compatible con iPhone 16 Pro Max Spigen Ultra Hybrid MagFit",
        imagen:"https://media.falabella.com/falabellaCO/136541407_01/w=1200,h=1200,fit=pad",
        categoria:{
            nombre:"accesorios",
            id:"accesorios"
        },
        precio:160000


    },
    {
        id:"accesorios-03",
        titulo:"Funda Carboprop con Magsafe para Samsung S25 Ultra Nillkin",
        imagen:"https://media.falabella.com/falabellaCO/140359616_01/w=1200,h=1200,fit=pad",
        categoria:{
            nombre:"accesorios",
            id:"accesorios"
        },
        precio:149900

    },
    {
        id:"accesorios-04",
        titulo:"Estabilizador Imagenes Video 3 Ejes Celular 3-Axis Handheld Gimbal H4",
        imagen:"https://media.falabella.com/falabellaCO/137053555_01/w=1200,h=1200,fit=pad",
        categoria:{
            nombre:"accesorios",
            id:"accesorios"
        },
        precio:329900

    }
    
];
//código Js
const contenedorProductos = document.querySelector("#contenedor-productos");
const botonesCategorias = document.querySelectorAll(".boton-categoria");
const tituloPrincipal = document.querySelector("#titulo-principal");
let botonesAgregar = document.querySelectorAll(".producto-agregar");
const numerito = document.querySelector("#numerito");

function cargarProductos(productosElegidos) {

    contenedorProductos.innerHTML = "";

    productosElegidos.forEach(producto => {

        const div = document.createElement("div");
        div.classList.add("producto");
        div.innerHTML = `
            <img class="producto-imagen" src="${producto.imagen}" alt="${producto.titulo}">
            <div class="producto-detalles">
                <h3 class="producto-titulo">${producto.titulo}</h3>
                <p class="producto-precio">$${producto.precio}</p>
                <button class="producto-agregar" id="${producto.id}">Agregar</button>
            </div>
        `;

        contenedorProductos.append(div);
    })

    actualizarBotonesAgregar();
}

cargarProductos(productos);

botonesCategorias.forEach(boton => {
    boton.addEventListener("click", (e) => {

        botonesCategorias.forEach(boton => boton.classList.remove("active"));
        e.currentTarget.classList.add("active");

        if (e.currentTarget.id != "todos") {
            const productoCategoria = productos.find(producto => producto.categoria.id === e.currentTarget.id);
            tituloPrincipal.innerText = productoCategoria.categoria.nombre;
            const productosBoton = productos.filter(producto => producto.categoria.id === e.currentTarget.id);
            cargarProductos(productosBoton);
        } else {
            tituloPrincipal.innerText = "Todos los productos";
            cargarProductos(productos);
        }

    })
});

function actualizarBotonesAgregar() {
    botonesAgregar = document.querySelectorAll(".producto-agregar");

    botonesAgregar.forEach(boton => {
        boton.addEventListener("click", agregarAlCarrito);
    });
}

let productosEnCarrito;

let productosEnCarritoLS = localStorage.getItem("productos-en-carrito");

if (productosEnCarritoLS) {
    productosEnCarrito = JSON.parse(productosEnCarritoLS);
    actualizarNumerito();
} else {
    productosEnCarrito = [];
}

function agregarAlCarrito(e) {
    const idBoton = e.currentTarget.id;
    const productoAgregado = productos.find(producto => producto.id === idBoton);

    if(productosEnCarrito.some(producto => producto.id === idBoton)) {
        const index = productosEnCarrito.findIndex(producto => producto.id === idBoton);
        productosEnCarrito[index].cantidad++;
    } else {
        productoAgregado.cantidad = 1;
        productosEnCarrito.push(productoAgregado);
    }

    actualizarNumerito();

    localStorage.setItem("productos-en-carrito", JSON.stringify(productosEnCarrito));
}

function actualizarNumerito() {
    let nuevoNumerito = productosEnCarrito.reduce((acc, producto) => acc + producto.cantidad, 0);
    numerito.innerText = nuevoNumerito;
}
