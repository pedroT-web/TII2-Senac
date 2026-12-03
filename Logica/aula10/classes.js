// criando classes

// camelCase
// snake_case
// PascalCase
// kebab-case

// nome
// idade
// profissao

class Pessoa {
    // criação base da class
    constructor(nomePessoa, idadePessoa, profissaoPessoa) {
        this.nome = nomePessoa
        this.idade = idadePessoa
        this.profissao = profissaoPessoa
    }

    quemSouEu() {
        return `Oi, eu sou o ${this.nome}, tenho ${this.idade} anos e trabalho como ${this.profissao}`
    }

    atualizarProfissao(novaProfissao) {

        if (novaProfissao == "") {
            console.log("Por favor informe uma profissão valida!")
            return false
        }
        this.profissao = novaProfissao
    }


    atualizarEndereco(lougradouro, nCasa) {

        if (lougradouro != "" && nCasa >= 0) {
            this.lougradouro = lougradouro
            this.nCasa = nCasa
        } else {
            console.log("Endereço não cadastrado, por favor revise!")
        }

    }
    // agora, vcs vão criar o metodo para imprimir o endereço!
}

let pessoa1 = new Pessoa("Paulo", 23, "Docente TI")
let pessoa2 = new Pessoa("Guto", 40, "Programador")

pessoa1.profissao = "Programador"
console.log(pessoa1.quemSouEu())

pessoa1.atualizarEndereco("Rua Padre Manoel", 10)

console.log(pessoa2.quemSouEu())
pessoa2.atualizarEndereco("Rua Angelino", -5)