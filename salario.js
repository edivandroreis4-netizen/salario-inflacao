import entradaDados from "readline-sync";

const salarioMinimo = [
    { ano: 2010, salario: 510.00 },
    { ano: 2011, salario: 545.00 },
    { ano: 2012, salario: 622.00 },
    { ano: 2013, salario: 678.00 },
    { ano: 2014, salario: 724.00 },
    { ano: 2015, salario: 788.00 },
    { ano: 2016, salario: 880.00 },
    { ano: 2017, salario: 937.00 },
    { ano: 2018, salario: 954.00 },
    { ano: 2019, salario: 998.00 },
    { ano: 2020, salario: 1045.00 }
];

const inflacao = [
    { ano: 2010, ipca: 5.91 },
    { ano: 2011, ipca: 6.50 },
    { ano: 2012, ipca: 5.84 },
    { ano: 2013, ipca: 5.91 },
    { ano: 2014, ipca: 6.41 },
    { ano: 2015, ipca: 10.67 },
    { ano: 2016, ipca: 6.29 },
    { ano: 2017, ipca: 2.95 },
    { ano: 2018, ipca: 3.75 },
    { ano: 2019, ipca: 4.31 },
    { ano: 2020, ipca: 4.52 }
];

const anoLabel = "Ano: ".padEnd(30, ".");
const salarioLabel = "Salário mínimo: ".padEnd(30, ".");
const crescimentoLabel = "Crescimento salarial: ".padEnd(30, ".");
const ipcaLabel = "Inflação IPCA: ".padEnd(30, ".");

const formatadorMoeda = new Intl.NumberFormat("pt-BR", {
    style: "currency",
    currency: "BRL"
});

function formatarPercentual(valor) {
    return valor.toFixed(2).replace(".", ",") + "%";
}

function listarSalarios() {
    for (const { ano, salario } of salarioMinimo) {
        console.log();
        console.log(anoLabel + ano);
        console.log(salarioLabel + formatadorMoeda.format(salario));
    }
}

function listarInflacao() {
    for (const { ano, ipca } of inflacao) {
        console.log();
        console.log(anoLabel + ano);
        console.log(ipcaLabel + formatarPercentual(ipca));
    }
}

function compararSalarioInflacao() {
    for (let i = 0; i < salarioMinimo.length; i++) {
        const { ano, salario } = salarioMinimo[i];
        const ipca = inflacao[i].ipca;

        let crescimentoFormatado = "-";

        if (i > 0) {
            const salarioAnterior = salarioMinimo[i - 1].salario;
            const diferenca = salario - salarioAnterior;
            const crescimento = (diferenca / salarioAnterior) * 100;

            crescimentoFormatado = formatarPercentual(crescimento);
        }

        console.log();
        console.log(anoLabel + ano);
        console.log(salarioLabel + formatadorMoeda.format(salario));
        console.log(crescimentoLabel + crescimentoFormatado);
        console.log(ipcaLabel + formatarPercentual(ipca));
    }
}

console.log("Escolha uma das alternativas:\n");
console.log("1 - Listar os salários mínimos de 2010 a 2020");
console.log("2 - Listar o índice IPCA de 2010 a 2020");
console.log("3 - Comparar o aumento salarial com o IPCA\n");

const escolha = Number(
    entradaDados.question("Digite o número da sua escolha: ")
);

if (!Number.isInteger(escolha) || escolha < 1 || escolha > 3) {
    console.log("\nDigite uma opção válida entre 1 e 3.");
    process.exit();
}

switch (escolha) {
    case 1:
        listarSalarios();
        break;

    case 2:
        listarInflacao();
        break;

    case 3:
        compararSalarioInflacao();
        break;
}