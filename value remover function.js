function destroyer (array, ...more) {
  let newArray = array.filter((element) => more.includes(element) === false);
  return newArray;
}
