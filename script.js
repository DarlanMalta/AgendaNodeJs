import readline from "node:readline"
import fs from "node:fs"
const rl = readline.createInterface({
    input: process.stdin,
    output:process.stdout
})
const notes=[]
rl.on('close', ()=>{
})
console.log(`Comandos do bloco de notas
    Add | List | Delete | CreateFile | Sair `)

rl.on('line', (comando)=> {

   if(comando === "Add"){
    rl.question("Qual nota deseja adicionar? : ", (answer)=>{
     notes.push(answer)
     console.log("Tarefa adicionada!")
     console.log(`Comandos do bloco de notas
    Add | List | Delete | CreateFile | Sair `)
    })
   }
   if(comando==="List"){
    notes.forEach((currentValue, index, array)=>{
      console.log(`${index +1} - ${currentValue}`)
    })
    console.log(`Comandos do bloco de notas
    Add | List | Delete | CreateFile | Sair `)
   }
   if(comando === "Delete"){
      rl.question("Qual número da tarefa que deseja deletar?", (indexDelet)=>{
        let indice = Number(indexDelet) - 1
         if (!Number.isInteger(indice) || indice < 0 || indice >= notes.length) {
      console.log("Número de tarefa inválido.")
      return
    }
    notes.splice(indice, 1)
    console.log("Tarefa deletada com sucesso!")
  })
     
}if (comando === "CreateFile") {
        rl.question("Digite o texto do arquivo: ", (textFile) => {
          fs.writeFileSync("meuarquivo.txt", textFile, "utf-8")
          console.log("Arquivo criado com sucesso!")
        })
      
   }
   if(comando === "Sair"){
    console.log("Até logo, aplicação finalizada!")
    rl.close()
}})