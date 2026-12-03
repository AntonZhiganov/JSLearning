let books = [
  {
    title: "Atomic Habits",
    authorName: "James Clear",
    releaseYear: 2018
  },
  {
    title: "The Tattooist of Auschwitz",
    authorName: "Heather Morris",
    releaseYear: 2018
  },
  {
    title: "A Word About the Slovo Building",
    authorName: "Volodymyr Kulish",
    releaseYear: 1966
  },
    {
    title: "The Shining",
    authorName: "Stephen King",
    releaseYear: 1977
  }
]

function sortByYear (book1, book2) {
  if (book1.releaseYear < book2.releaseYear) {
    return -1
  }
  else if (book1.releaseYear > book2.releaseYear) {
    return 1
  }
  else {
    return 0
  }
}

let filteredBooks = books.filter((year) => year.releaseYear <= 2000)

filteredBooks.sort(sortByYear);

console.log(filteredBooks)