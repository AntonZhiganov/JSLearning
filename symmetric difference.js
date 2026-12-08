function diffArray (arr1, arr2) {

  let firstArray = arr1.filter((element) => arr2.includes(element) === false);
  let secondArray = arr2.filter((element) => arr1.includes(element) === false);
  let arr = firstArray.concat(secondArray)
  
  return arr
}

console.log(diffArray(["pen", "book"], ["book", "pencil", "notebook"]));