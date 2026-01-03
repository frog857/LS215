let names = ['Heather', 'Gisella', 'Katsuki', 'Hua', 'Katy', 'Kathleen', 'Otakar'];

function mostFrequentFirstLetter(array) {
  let letters = array.map(el => el[0])

  let counts = letters.reduce((obj, letter) => {
    obj[letter] = obj[letter] || 0;
    obj[letter] += 1;
    return obj;
  }, {});

  let mostFrequentFirstLetter = Object.keys(counts).reduce((lastLetter, currentLetter) => {
    if (counts[lastLetter] > counts[currentLetter]) {
      return lastLetter
    }
    return currentLetter;
  });
  return mostFrequentFirstLetter;
}

console.log(mostFrequentFirstLetter(names));