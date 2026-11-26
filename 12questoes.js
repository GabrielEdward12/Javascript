//Questão 1

let aluno = [
    "Gabriel", 19 , "Informática"
];
console.log(aluno[0] + ", " + aluno[2]);

//Questão 2

let produtos = {
    nome: "Borracha",
    preco: 5,
    ante: function(){
        console.log("Nome: " +  this.nome);
        console.log("Preço: " + this.preco);
    },
    novopreco: function(){
        this.preco = 8;
        console.log("Novo preco: " + this.preco);
    }
};
produtos.ante();
produtos.novopreco();

//Questão 3

let cachorro = {
    nome: "rex",
    raca: "Pinscher",
    latir: function(){
        console.log("Au Au!");
    }
}
cachorro.latir();

//Questão 4

let filme = {
    titulo: "O Substituto",
    ano: 2011,
    genero: "Drama/Romance",
    exibirInfo: function(){
        console.log(this.titulo);
        console.log(this.ano);
        console.log(this.genero);
    }
};
filme.exibirInfo();
 //Questão 5

 let contador = {
    valor: 0,
    incrementar: function(){
        this.valor=this.valor + 1;
        console.log("Valor atual: " + this.valor);
    }
};
contador.incrementar();
contador.incrementar();
contador.incrementar();

//Questão 6

let conta = {
    titular: "Gabriel",
    saldo: 100,
        depositar: function(){
        this.saldo = this.saldo + 50;
        console.log("Saldo: " + this.saldo);
    },
        sacar: function(){
        this.saldo = this.saldo - 30;
        console.log("Saque de 30: " + this.saldo);
    },
        mostrarSaldo: function(){
        
        console.log("Saldo atual: R$" + this.saldo);
    }


};
conta.depositar();
conta.sacar();
conta.mostrarSaldo();

//Questão 7

let disciplinas = [
    "Front-end", "Back-end","Javascript"
];
console.log(disciplinas[0]);
console.log(disciplinas.length);

//Questão 8

let tarefas = [
    "Limpar", "Escovar os dentes"
];
tarefas.push("Tomar banho", "Responder as questões");
tarefas.pop();
console.log(tarefas);
console.log(tarefas.length);









