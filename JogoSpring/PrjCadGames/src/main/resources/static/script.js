function pesquisarJogo(){

const searchId = document.getElementById("searchId").value;

if(searchId === ""){
alert("Digite um ID");
return;
}

fetch(`http://localhost:8080/jogos/${searchId}`)
.then(response => {

if(response.status === 404){
throw new Error("Jogo não encontrado");
}

return response.json();

})
.then(data => {

document.getElementById("name").value = data.name;
document.getElementById("platform").value = data.platform;
document.getElementById("price").value = data.price;
document.getElementById("category").value = data.category;

const resultadoPesquisa = document.getElementById("resultadoPesquisa");

resultadoPesquisa.innerHTML = `
<h3>ID: ${data.id}</h3>
<img style="max-width:200px" src="data:image/jpeg;base64,${data.thumbnail}" alt="thumbnail do jogo">
`;

})
.catch(error => {

console.error(error);

const resultadoPesquisa = document.getElementById("resultadoPesquisa");

resultadoPesquisa.innerHTML = "Jogo não encontrado. Inserir ID válido";

});

}


function excluirJogo() {
   const searchId = document.getElementById("searchId").value;
   if (searchId === "") {
       alert("Digite um ID para exluir");
       return;
   }
   fetch(`http://localhost:8080/jogos/${searchId}`,{
       method:"DELETE"
   })
   .then(response =>{
       if(!response.ok){
           throw new Error("Erro ao exluir");
       }
       alert("Jogo Excluido com sucesso");
       document.getElementById("pesquisaForm").reset();
       document.getElementById("resultadoPesquisa").innerHTML="";
   }).catch(error => {
       console.error(error);
       alert("Erro ao excluir o Jogo");
   });    
}

