//alert('Arquivo separado');
document.getElementById("texto").innerHTML = "Meu primeiro programa em <b>JavaScript</b>";
document.getElementById("frase1").innerHTML = "Estou aprendendo <b>JavaScript</b>";
document.getElementById("frase2").innerHTML = "Meu curso é no <i>SENAI</i>";

document.write("Olá, alunos!");
document.write("<h2> Aprendendo JavaScript</h2>");
document.write("<br>Resultado: " + (10+20));


console.log("--------------------------------------------------------------");

console.log("Olá, alunos!");
console.log("Bem vindo ao JavaScript!");
console.log(10+20);
console.log("--------------------------------------------------------------");
//---------------------------------------------------------------------------------------------------//
var nome = "Carlos";
var idade = 18;
var idade = 30;

console.log(nome);
console.log(idade);
console.log("--------------------------------------------------------------");
//---------------------------------------------------------------------------------------------------//
let cidade = "Imperatriz";
cidade = "São Luís";

console.log(cidade);
console.log("--------------------------------------------------------------");
//---------------------------------------------------------------------------------------------------//
const pi = 3.14;
console.log(pi);
console.log("--------------------------------------------------------------");
//---------------------------------------------------------------------------------------------------//
let nome1 = "Jeffeson";
let sobrenome = "Helio";

let nomecompleto = nome1 + " " + sobrenome;
console.log(nomecompleto);
console.log("--------------------------------------------------------------");
//---------------------------------------------------------------------------------------------------//
let frase1 = "Estou aprendendo ";
let frase2 = "JavaScript ";
let frase3 = "no SENAI";

let resultado = frase1.concat(frase2).concat(frase3);
console.log(resultado);
console.log("--------------------------------------------------------------");
//---------------------------------------------------------------------------------------------------//
let preco = 25;
let desconto = 20;
let quantidade = 4;

let total = preco * quantidade;
let valorfinal = total - desconto;
let parcela = valorfinal/4;

console.log("O total é " + total);
console.log("O valor final é " + valorfinal);
console.log("O valor da parcela é " + parcela);
console.log("--------------------------------------------------------------");
//---------------------------------------------------------------------------------------------------//
let preco1 = 15;
let desconto1 = 10;
let quantidade1 = 6;

let total1 = preco1 * quantidade1;
let valorfinal1 = total1 - desconto1;
let parcela1 = valorfinal1/2;

console.log("O total é " + total1);
console.log("O valor final é " + valorfinal1);
console.log("O valor da parcela é " + parcela1);
console.log("--------------------------------------------------------------");
//---------------------------------------------------------------------------------------------------//
let p = 40;
let q = 3;
let d = 30;

let t = p * q;
let v = t - d;
let pa = v/3;

console.log("O total é " + t);
console.log("O valor final é " + v);
console.log("O valor da parcela é " + pa);
console.log("--------------------------------------------------------------");
//---------------------------------------------------------------------------------------------------//
function saudacao(){
    console.log("Olá, seja bem vindo!");
}
saudacao();
console.log("--------------------------------------------------------------");
//---------------------------------------------------------------------------------------------------//
function saudacao(nome){
    console.log("Olá," + nome);
}
saudacao("Maria");
saudacao("Pedro");
saudacao("Carlos");
console.log("--------------------------------------------------------------");
//---------------------------------------------------------------------------------------------------//
function somar(numero1, numero2,numero3){
    return numero1 + numero2 + numero3;
}
let resultado1 = somar(10,20,30);
console.log(resultado1);
console.log("--------------------------------------------------------------");
//---------------------------------------------------------------------------------------------------//
function verificaridade(idade){
     if(idade >= 18){
        return "Maior de idade";

     } else {
        return "Menor de idade";
     }
}
console.log(verificaridade(20));
console.log(verificaridade(15));
console.log("--------------------------------------------------------------");

//---------------------------------------------------------------------------------------------------//
function media(nota1,nota2){
    let media = (nota1+ nota2)/2;
    return media;   
}
console.log(media(10,9));
console.log("--------------------------------------------------------------");

//Atividade. Questão 1

let preco3 = 550;
let nomeproduto = "GTA VI";
let marca = "Rockstar Games";

console.log("O produto " + nomeproduto + " da marca " + marca + " está custando R$" + preco3);
console.log("--------------------------------------------------------------");

//Atividade. Questão 2

let nome3 = "Gabriel";
let destino = "São Paulo";

/* alert(" Seja bem vindo," + nome3 + "! Você chegou ao destino " + destino); */

console.log("--------------------------------------------------------------");

//Atividade. Questão 3

let curso = "Informática";
let cargahoraria = 120;
 
document.write("<br>O nome do curso é " + curso + " e a sua carga horária é de " + cargahoraria);

//Atividade. Questão 4

let saldo = 100;
let deposito = 50;

console.log("A soma entre o saldo e o deposito é de " + (saldo+deposito));

//Atividade. Questão 5

function media2(n1,n2){
    let media = (n1+n2)/2;
    return media;
}
document.write("<br>O resultado da media entre a nota 1 e a nota 2 é de " + media(10,7));

//Atividade. Questão 6

let animal = "Cachorro";
let comida = "carne";
let lugar = "quintal";


/* alert("O " + animal + " comeu " + comida + " no " + lugar); */

//Atividade. Questão 7

let num1 = 34;
let num2 = 33;
let soma = num1 + num2;
console.log("A soma entre o número 1 e o número 2 é de " + soma);

//Atividade. Questão 8

let estoqueinicial = 100;
let produtosVendidos = 30;
let estoqueFinal = estoqueinicial - produtosVendidos;
document.write("<br> O estoque final é de " + estoqueFinal);

//Atividade. Questão 9 

let precoProduto = 23;
let quantidadeProduto = 4;
let valorTotal = precoProduto + quantidadeProduto;

/* alert("O valor final é de " + valorTotal); */

//Atividade. Questão 10

let nume1 = 15;
let nume2 = 4;

let soma1 = nume1 + nume2;
let subtracao = nume1 - nume2;
let multiplicacao = nume1 * nume2;
let divisao = nume1 / nume2;
let resto = nume1 % nume2;

document.write("<br>Soma: " + soma1);
document.write("<br>Subtração: " + subtracao);
document.write("<br>Multiplicação: " + multiplicacao);
document.write("<br>Divisão: " + divisao);
document.write("<br>Resto: " + resto);

//---------------------------------------------------------------------------------------------------//
let aluno = {
    nome: "Carlos",
    idade: 20,
    curso: "Informática"
};
console.log(aluno);
console.log("----------------------------------------------------------");

//Métodos-------------------------------------------------------------------------------------------//
const carro = {
    marca: "Toyota",
    modelo: "Corolla",
    acelerar(){
        console.log("Acelerando!");
    },
    buzina(){
        console.log("Buzinando!");
    }
};
carro.acelerar();
carro.buzina();
console.log("----------------------------------------------------------");
//---------------------------------------------------------------------------------------------------//
let produto = {
    nome: "Celular",
    preco: 2800.00,
    exibirInfo: function(){
        console.log("Produto: " + this.nome);
        console.log("Preco: " + this.preco);
    }
};
produto.exibirInfo();
console.log("----------------------------------------------------------");
//---------------------------------------------------------------------------------------------------//
let carro1 = {
    marca: "Toyota",
    modelo: "Corolla",
    velocidade: 0,
    acelerar: function(){
        this.velocidade += 20;
        console.log("Velocidade atual: " + this.velocidade + " km/h");
    },
    frear: function(){
        this.velocidade = 0;
        console.log("Carro parado!");
    }
};
carro1.acelerar();
carro1.acelerar();
carro1.frear();
console.log("----------------------------------------------------------");
//---------------------------------------------------------------------------------------------------//
let celular1 = {
    marca: "Samsung",
    modelo: "Galaxy S21",
    cor: "Preto",
    bateria: 60,
    ligar: function(){
        console.log("Celular ligado!");
    },
    carregar: function(){
        this.bateria += 20;
        console.log("Bateria carregada! Nível atual: " + this.bateria + "%");
    },
    desligar: function(){
        console.log("Celular desligado!");
    }
};
celular1.ligar();
celular1.carregar();
celular1.desligar();
console.log("----------------------------------------------------------");
//---------------------------------------------------------------------------------------------------//
let ventilador = {
    marca: "Mondial",
    velocidade: 0,
    ligar: function(){
        this.velocidade = 3;
        console.log("Ventilador ligado!");
        console.log("Velocidade atual: " + this.velocidade);
    }
};
ventilador.ligar();
console.log("----------------------------------------------------------");
//---------------------------------------------------------------------------------------------------//
let livro = {
    titulo: "Dom Casmurro",
    paginas: 256,
    exibirDados: function(){
        console.log("Título: " + this.titulo);
        console.log("Páginas: " + this.paginas);
    }
};
livro.exibirDados();
console.log("----------------------------------------------------------");
//---------------------------------------------------------------------------------------------------//
let saldo2 ={
    titular: "Carlos",
    saldo: 1000,
    deposito: 200,
    saque: 150,
    depositar: function(){
        this.saldo = this.saldo + this.deposito
        console.log("Depósito realizado: " + this.deposito);
        console.log("Saldo atualizado: " + this.saldo );
    },
    sacar: function(){
        this.saldo = this.saldo - this.saque
        console.log("Saque realizado: " + this.saque);
        console.log("Saldo atualizado: " + this.saldo);
    },
    consultarSaldo: function(){
        console.log("Titular: " + this.titular);
        console.log("Saldo disponívrl: " + this.saldo);
    }
};
saldo2.depositar();
saldo2.sacar();
saldo2.consultarSaldo();
console.log("Array-----------------------------------------------------");
//Array---------------------------------------------------------------------------------------------//

let produtos =  [];

produtos.push("Pincel","Caneta","Lápis","Caderno","Apontador");

let resultado2 = produtos.join(" - ");

console.log(resultado2);

//---------------------------------------------------------------------------------------------------//
console.log("")
let alimentos = [
    "Arroz", "Feijão","Leite"

];
alimentos.push("Café", "Açúcar");

alimentos.pop();

let novosAlimentos = [
    "Macarrão", "Óleo"
];

const estoque = alimentos.concat(novosAlimentos);

console.log(alimentos);
console.log(novosAlimentos);
console.log(estoque);
console.log("Primeira array");
let nomes = [
    "Ana","Bruno", "Carlos"
];
let frutas = [
    "Maça", "Banana", "Uva", "Laranja"
];


/* 
frutas.pop() remove o ultimo elemento
frutas.shift() remove o primeiro elemento 
*/

console.log(frutas);
console.log(frutas.join(" | "));
let cores = [
    "Azul","Amarelo","Branco"
];


cores.push("Preto","Roxo"); //adiciona elementos

console.log(cores);
console.log(cores.join(" | "));

let alunos = [
    "Epaminondas","Glauco","Edilene"
];
console.log(alunos);
console.log(alunos.join(" - "));


const concat = alunos.concat(cores,frutas);
console.log(concat);

let frutas1 = ["Maça","Banana","Uva","Laranja"];

/* 
frutas1.splice(1,2); vc escolhe os elementos que serão deletados a partir do primeiro índice 
*/

frutas1.sort(); // coloca os elementos em ordem alfabética
console.log(frutas1);

/* function exibirmsg(){
        alert("Olá,manos!");
        document.body.style.backgroundColor="yellow";
    }
function corinicial (){
        document.getElementById("caixa").style.backgroundColor="red";
    }
function corfinal (){
        document.getElementById("caixa").style.backgroundColor="white";
    }

function mostrarTexto() {
    let p = document.getElementById("mensagem");
    p.append('o mouse moveu ');
}
function limpaTexto(){
    document.getElementById("campoTexto")
    .value = "";
}
function mostrarTexto2(){
    let nome = document.getElementById("nome").value;
    document.getElementById("mensagem").innerText = "Nome digitado: " + nome;

}
function alterarCor(){
    document.body.style.backgroundColor="red";
    document.getElementById("nome").innerText
}
function mostrarTecla(){
    document.getElementById("msg")
    .innerText = "Tecla pressionada!";
} */

    function mostrarmsg(){
        document.getElementById("msg")
        .innerText = "Tamanho da tela alterado!"
    }