const cliente = {
    nome: "Kaique",
    idade: 24,
    email: "joao@firma.com",
    telefone: ["42 555666777", "42 222333444"]
};

cliente.enderecos = [
{
    rua: "R. Rosalvo Petrechen",
    numero: 490,
    apartamento: true,
    complemento: "ap 3",
},
];

for (let chave in cliente){
    console.log(`A chave ${chave} tem o valor ${clientecliente[chave]}`);
}
