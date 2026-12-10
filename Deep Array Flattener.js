function steamrollArray (array) {

  let result = [];

  for (let i = 0; i < array.length; i++) {
    if (Array.isArray(array[i])) {

      steamrollArray(array[i])
      result = result.concat(steamrollArray(array[i]))

    }
    else {
      result.push(array[i]);
    }
  }

  return result
}

console.log(steamrollArray([[["a"]], [["b"]]]))