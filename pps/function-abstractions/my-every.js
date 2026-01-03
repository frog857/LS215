function myOwnEvery(array, func) {
  for (let i = 0; i < array.length; i++) {
    console.log(func(array[i]));
    if (func(array[i]) === false) return false;
  }
  return true;
}

let isAString = value => typeof value === 'string';
console.log(myOwnEvery([4, 'a', 'a234', '1abc', 4], isAString));       // true