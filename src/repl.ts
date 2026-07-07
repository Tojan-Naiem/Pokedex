import readline from "node:readline"

export default function cleanInput(input:string):string []{
    let arrS:string[] =input.trim().toLowerCase().split(/\s+/);
    return arrS;
}
export function startREPL() {
    console.log("Welcome to Pokedex REPL");
    const rl =readline.createInterface({
input: process.stdin,
  output: process.stdout,
  prompt: "pokedex > ",
})

rl.prompt()
rl.on("line",(input)=>{
    if(input.trim()===""){
        rl.prompt()
        return;
    }
    const a=cleanInput(input)
    console.log("Your command was:",a[0])
    rl.prompt()
})
}
