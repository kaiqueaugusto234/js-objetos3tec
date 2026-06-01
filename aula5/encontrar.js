const clientes = require("./cliente.json");

function encontrar(lista, chave, valor){
    return lista.find((item) => item[chave] === valor);
}

const encontrado = encontrar(clientes, "nome", "Kirby");

    const econtrado2 = encontrar(clientes, "telefone", "18977479960");

    console.log(encontrado);

    console.log(encontrado)