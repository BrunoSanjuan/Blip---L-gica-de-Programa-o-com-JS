/*
Crie uma variável para armazenar o nome e a quantidade de experiência (XP) de um herói, depois utilize uma estrutura de decisão para apresentar alguma das mensagens abaixo:

Se XP for menor do que 1.000 = Ferro
Se XP for entre 1.001 e 2.000 = Bronze
Se XP for entre 2.001 e 5.000 = Prata
Se XP for entre 5.001 e 7.000 = Ouro
Se XP for entre 7.001 e 8.000 = Platina
Se XP for entre 8.001 e 9.000 = Ascendente
Se XP for entre 9.001 e 10.000= Imortal
Se XP for maior ou igual a 10.001 = Radiante

## Saída

Ao final deve se exibir uma mensagem:
"O Herói de nome **{nome}** está no nível de **{nivel}**"
*/


var nomeHeroi = 'Hércules'
var qtdXp = 9999

if (qtdXp <= 1000 ) {
    console.log(`O Herói ${nomeHeroi} está no nível Ferro`)

} else if (qtdXp > 1000 && qtdXp <= 2000) {
    console.log(`O Herói ${nomeHeroi} está no nível Bronze`)

} else if (qtdXp > 2000 && qtdXp <= 5000) {
    console.log(`O Herói ${nomeHeroi} está no nível Prata`)

} else if (qtdXp > 5000 && qtdXp <= 7000) {
    console.log(`O Herói ${nomeHeroi} está no nível Ouro`)

} else if (qtdXp > 7000 && qtdXp <= 8000) {
    console.log(`O Herói ${nomeHeroi} está no nível Platina`)

} else if (qtdXp > 8000 && qtdXp <= 9000) {
    console.log(`O Herói ${nomeHeroi} está no nível Ascendente`)

} else if (qtdXp > 9000 && qtdXp <= 10000) {
    console.log(`O Herói ${nomeHeroi} está no nível Imortal`)

} else {
    console.log(`O Herói ${nomeHeroi} está no nível Radiante!`)
}