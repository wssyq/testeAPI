const enderecoSalvo = localStorage.getItem("endereco");

if (enderecoSalvo) {
    const dados = JSON.parse(enderecoSalvo);

    document.getElementById("cep").value = dados.cep;
    document.getElementById("logradouro").value = dados.logradouro;
    document.getElementById("bairro").value = dados.bairro;
    document.getElementById("cidade").value = dados.cidade;
    document.getElementById("estado").value = dados.estado;
}
document.getElementById("cep").addEventListener("blur", (evento)=> {
    const elemento = evento.target;
    const cepInformado = elemento.value;

    if(!(cepInformado.length === 8))
        return;

    fetch(`https://viacep.com.br/ws/${cepInformado}/json/`)
        .then(response => response.json())
        .then(data => {
            if(!data.erro){
                document.getElementById(`logradouro`).value = data.logradouro;
                document.getElementById(`bairro`).value = data.bairro;
                document.getElementById(`cidade`).value = data.localidade;
                document.getElementById(`estado`).value = data.uf;
                

                localStorage.setItem("endereco", JSON.stringify({
                    cep: cepInformado,
                    logradouro: data.logradouro,
                    bairro: data.bairro,
                    cidade: data.localidade,
                    estado: data.uf
                }))
            }else{
                alert.apply("Cep não encontrado.")
            }
        })
        .catch(error => console.error("Erro ao buscar o CEP:", error));
})
    