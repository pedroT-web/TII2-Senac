// Crie uma classe chamada Livro.
// Dentro dela, crie um constructor que receba os seguintes parâmetros:
// • titulo
// • autor
// • ano
// • genero
// Utilize o this para armazenar os valores recebidos nos atributos do objeto.

// Dentro da classe Livro, crie um método chamado apresentarLivro().
// Esse método deverá exibir o título, autor, ano e gênero do livro.

// Crie três objetos utilizando a classe Livro.
// Utilize livros diferentes e informe todos os dados necessários durante a criação dos objetos

// Exiba o título do primeiro livro acessando diretamente seu atributo.
// • Execute o método apresentarLivro() dos três objetos.
// • Altere o gênero do segundo livro diretamente pelo objeto.
// • Execute novamente o método do segundo livro para visualizar a alteração.

class Livro {
    constructor(tituloLivro, autorLivro, anoLivro, generoLivro) {
        this.titulo = tituloLivro
        this.autor = autorLivro
        this.ano = anoLivro
        this.genero = generoLivro
    }

    apresentarLivro() {
        return `O título do livro é: ${this.titulo}\nO autor do livro é: ${this.autor}\nO ano de publicação foi: ${this.ano}\ne o gênero do livro é: ${this.genero}\n`
    }
}

let livro1 = new Livro("O homem mais rico da babilônia", "George S. Clason", 1926, "finanças pessoais")
let livro2 = new Livro("Entendendo Algoritmos", "Aditya Y. Bhargava", 2017, "Tecnologia")
let livro3 = new Livro("Clean Code", "Robert C. Martin", 2009, "Programação")


console.log(livro1.titulo + "\n")

console.log(`${livro1.apresentarLivro()}\n${livro2.apresentarLivro()}\n${livro3.apresentarLivro()}`)

livro2.genero = "Programação"
console.log(livro2.apresentarLivro())

// Atividade 2

// Crie uma classe chamada Funcionario.
// O constructor deverá receber:
// • nome
// • cargo
// • salario
// • horasTrabalhadas
// Armazene todas as informações utilizando this.

// Crie um método chamado mostrarDados() que exiba todas as informações do funcionário.

// Crie um método chamado aumentarSalario() que receba um percentual de aumento.
// O método deverá calcular o novo salário e atualizar o atributo salario.
// Exemplo: se o funcionário recebe R$ 2.000,00 e recebe um aumento de 10%, seu novo salário
// será R$ 2.200,00.

// Crie dois objetos utilizando a classe Funcionario.
// Informe dados diferentes para cada funcionário.

// • Execute mostrarDados() para os dois funcionários.
// • Aplique um aumento de 10% no salário do primeiro funcionário.
// • Aplique um aumento de 15% no salário do segundo funcionário.
// • Execute novamente mostrarDados() para conferir os novos salários.
// • Altere diretamente o cargo do primeiro funcionário.
// • Exiba novamente os dados para verificar a alteração

class Funcionario {
    constructor(nomeFuncionario, cargoFuncionario, salarioFuncionario, horasTrabalhadasFuncionario) {
        this.nome = nomeFuncionario
        this.cargo = cargoFuncionario
        this.salario = salarioFuncionario
        this.horasTrabalhadas = horasTrabalhadasFuncionario
    }

    mostrarDados() {
        return `O funcionário ${this.nome} atua como ${this.cargo} e recebe R$ ${this.salario}\nEle tem ${this.horasTrabalhadas} Horas de Trabalho\n`
    }

    aumentarSalario(percentualAumento) {
        let novoSalario = this.salario * (1 + percentualAumento / 100)
        this.salario = novoSalario
        console.log(`O novo salário do ${this.nome} é: R$ ${novoSalario}\n`)
    }
}

let funcionario1 = new Funcionario("Pedro Augusto", "Programador Java Junior", 7000, 100)
let funcionario2 = new Funcionario("Paulo Santos", "Programador Fullstack Pleno", 34000, 10)
let funcionario3 = new Funcionario("Guto Xavier", "Programador Fullstack Senior", 100000, 1)

console.log(funcionario1.mostrarDados() + "\n" + funcionario2.mostrarDados())

funcionario1.aumentarSalario(10)
funcionario2.aumentarSalario(15)

console.log(funcionario1.mostrarDados() + "\n" + funcionario2.mostrarDados())

funcionario1.cargo = "Programador Java Pleno"

console.log(funcionario1.mostrarDados())

// Atividade 03

// Crie uma classe chamada Jogo.
// O constructor deverá receber:
// • nome
// • genero
// • plataforma
// • horasJogadas
// • nota
// Utilize this para armazenar as informações.

// Crie um método chamado mostrarJogo() que apresente todas as informações cadastradas.

// Crie um método chamado registrarHoras() que receba uma quantidade de horas e adicione
// esse valor ao atributo horasJogadas.

// Crie um método chamado avaliarJogo() que receba uma nota e atualize o atributo nota.
// A nota deverá ser um número entre 0 e 10. Caso seja informado um valor fora desse
// intervalo, o método deverá informar que a nota é inválida e não deverá alterar a avaliação
// anterior.

// Crie três objetos utilizando a classe Jogo.
// Cadastre jogos diferentes, informando todos os atributos necessários.

// • Exiba as informações dos três jogos.
// • Registre 5 horas jogadas no primeiro jogo.
// • Registre 12 horas jogadas no segundo jogo.
// • Atualize a nota do primeiro jogo para 9.
// • Tente atualizar a nota do segundo jogo para 11.
// • Exiba novamente as informações dos três jogos.
// • Acesse diretamente o atributo horasJogadas do terceiro jogo e altere seu valor.
// • Exiba novamente as informações do terceiro jogo.

class Jogo {
    constructor(nomeJogo, generoJogo, plataformaJogo, horasJogadasJogo, notaJogo) {
        this.jogo = nomeJogo
        this.genero = generoJogo
        this.plataforma = plataformaJogo
        this.horas = horasJogadasJogo
        this.nota = notaJogo
    }

    mostrarJogo() {
        return `O jogo ${this.jogo} é do gênero ${this.genero}, você pode encontralo disponível na ${this.plataforma}, suas horas jogadas são ${this.horas} e a nota dele é ${this.nota}\n`
    }

    registrarHoras(horas) {
        this.horas = this.horas + horas

        console.log(`Horas Jogadas Atualizada! Agora você tem ${this.horas} horas jogadas no ${this.jogo}\n`)
    }

    avaliarJogo(nota) {
        if (nota > 10 || nota <= 0) {
            console.log("A nota é inválida\n")
        } else {
            this.nota = nota
        }
    }
}

let jogo1 = new Jogo("The last of Us 2", "História / Zumbi", "Steam", 0, 0)
let jogo2 = new Jogo("Gta 6", "História / Mundo Aberto", "Playstation", 0, 0)
let jogo3 = new Jogo("Fifa 26", "Futebol", "Steam", 0, 0)

console.log(jogo1.mostrarJogo())
console.log(jogo2.mostrarJogo())
console.log(jogo3.mostrarJogo())

jogo1.registrarHoras(5)
jogo2.registrarHoras(12)

jogo1.avaliarJogo(9)
jogo2.avaliarJogo(11)

console.log(jogo1.mostrarJogo())
console.log(jogo2.mostrarJogo())
console.log(jogo3.mostrarJogo())

jogo3.horas = 80
console.log(jogo3.mostrarJogo())
