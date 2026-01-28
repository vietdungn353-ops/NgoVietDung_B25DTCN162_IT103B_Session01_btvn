let nameBook = prompt("Hãy nhập tên sách");
console.log("Sách: ",nameBook);
let yearBook = prompt("Hãy nhập năm xuất bản sách");
yearBook = Number(yearBook);
console.log("Năm xuất bản: ", yearBook);
let age = new Date().getFullYear() - yearBook;
console.log(`Tuổi của sách: ${Number(age)} tuổi`);