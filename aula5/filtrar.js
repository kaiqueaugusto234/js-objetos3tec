const clientes = require("./cliente.json");

function filtrarApartamentoSemComplementos(clientes){
    return clientes.filter((cliente)) =>{
        return{
            cliente.endereco.apartamento && !cliente.email.endereco.has0wnProperty("complemento")
        );
    });
}

const filtrados = filtrarApartamentosSemComplementos(clientes);

console.log