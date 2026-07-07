export default function cleanInput(input:string):string []{
    let arrS:string[] =input.trim().toLowerCase().split(/\s+/);
    return arrS;
}