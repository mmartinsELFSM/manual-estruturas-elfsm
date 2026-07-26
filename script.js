const estruturas = [

{
nome:"CE2",
descricao:"Resumo da estrutura CE2.",
pdf:"pdf/CE2.pdf"
},

{
nome:"CE2CF",
descricao:"Resumo da estrutura CE2CF.",
pdf:"pdf/CE2CF.pdf"
},

{
nome:"CE2.3",
descricao:"Resumo da estrutura CE2.3.",
pdf:"pdf/CE2.3.pdf"
},

{
nome:"CE3",
descricao:"Essa estrutura é utilizada para início e fim de rede compacta.",
pdf:"pdf/CE3.pdf"
},

{
nome:"CE3PR",
descricao:"Resumo da estrutura CE3PR.",
pdf:"pdf/CE3PR.pdf"
},

{
nome:"CE3-CE3",
descricao:"Resumo da estrutura CE3-CE3.",
pdf:"pdf/CE3-CE3.pdf"
},

{
nome:"CE4",
descricao:"Resumo da estrutura CE4.",
pdf:"pdf/CE4.pdf"
},

{
nome:"CE4TR",
descricao:"Resumo da estrutura CE4TR.",
pdf:"pdf/CE4TR.pdf"
},

{
nome:"CEJ1",
descricao:"Resumo da estrutura CEJ1.",
pdf:"pdf/CEJ1.pdf"
},

{
nome:"CEJ2",
descricao:"Resumo da estrutura CEJ2.",
pdf:"pdf/CEJ2.pdf"
},

{
nome:"CEJ2TR",
descricao:"Resumo da estrutura CEJ2TR.",
pdf:"pdf/CEJ2TR.pdf"
},

{
nome:"CE4 CF",
descricao:"Resumo da estrutura CE4 CF.",
pdf:"pdf/CE4 CF.pdf"
}

];

const lista=document.getElementById("lista");

function carregar(texto=""){

    lista.innerHTML="";

    estruturas

    .filter(e=>e.nome.toLowerCase().includes(texto.toLowerCase()))

    .forEach(e=>{

        lista.innerHTML+=`

        <div class="item"

        onclick="abrir('${e.nome}')">

        ${e.nome}

        </div>

        `;

    });

}

carregar();

document.getElementById("pesquisa").onkeyup=function(){

    carregar(this.value);

}

function abrir(nome){

    const e=estruturas.find(x=>x.nome==nome);

    document.getElementById("titulo").innerHTML=e.nome;

    document.getElementById("descricao").innerHTML=e.descricao;

    document.getElementById("pdf").href=e.pdf;

    document.getElementById("janela").classList.add("ativo");

}

document.getElementById("fechar").onclick=function(){

    document.getElementById("janela").classList.remove("ativo");

}