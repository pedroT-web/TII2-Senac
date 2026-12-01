// Só existe 151 pokemon
// O resto é frescura

// Meus Pokemon 

// 6 Pokemon
// let nomePokemon1 = "Pikachu"
// let nomePokemon2 = "Noviern"
// let nomePokemon3 = "Machamp"
// let nomePokemon4 = "Charizard"
// let nomePokemon5 = "Snorlax"
// let nomePokemon6 = "Mewtwo"

// let tipoPokemon1 = "Elétrico"
// let tipoPokemon2 = "Voador"
// let tipoPokemon3 = "Lutador"
// let tipoPokemon4 = "Fogo"
// let tipoPokemon5 = "Normal"
// let tipoPokemon6 = "Psíquico"

// console.log(`Meu pokemon favorito é: ${nomePokemon2} ele é do tipo ${tipoPokemon1}`)


// Objeto
let pokemon1 = {
    // chave: valor
    nome: "Pikachu",
    tipo: "Elétrico",
    habilidade: "Raio",
    ataque: 100,
    defesa: 120,
    apresentacao: function () {
        // comando this -> ele é uma referencia a ele mesmo
        return `Dados do Pokemon\nNome: ${this.nome}\nTipo: ${this.tipo}\nHabilidade: ${this.habilidade}`
    }
}

// console.log(pokemon1.nome)
// console.log(pokemon1.habilidade)
// console.log(pokemon1.ataque)
// console.log(pokemon1.defesa)

// pokemon1.defesa = 100 // atualizar qualquer informação.

// console.log(pokemon1.defesa)

console.log(pokemon1.apresentacao())

// =============================================================================================================================================================================================

let carro1 = {
    nome: "m3",
    modelo: "Competition",
    ano: 2026,
    marca: "BMW",
    apresentacao: function () {
        return `O meu carro é uma ${this.nome}\nNo modelo ${this.modelo}\ndo ano ${this.ano}\nda marca ${this.marca}`
    }
}

console.log(carro1.apresentacao())

