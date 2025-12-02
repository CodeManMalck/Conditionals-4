// Write your code below
function getHeadline(superhero, city) {
   var alias = '';

    if (superhero==='Superman' && city==='Metropolis'){
        alias = 'Clark Kent';
    } else if (superhero==='Batman' && city==='Gotham City') {
        alias = 'Bruce Wayne';
    } else if (superhero==='Spiderman' && city==='New York City') {
        alias = 'Peter Parker'
    } else {
        return ''
    }
    
    return `${superhero}, living under the alias of ${alias}, saved the city of ${city}!`
}



getHeadline('Spiderman', "New York City")