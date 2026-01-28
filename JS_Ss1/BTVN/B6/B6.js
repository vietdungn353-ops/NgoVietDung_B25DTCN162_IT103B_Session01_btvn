let bookName = prompt("Hãy nhập tên sách").trim().toUpperCase();
let bookId = prompt("Số thứ tự sách trong thư viện");
console.log("Tên sách gốc:", bookName);
console.log(`Mã sách sau khi chuẩn hóa: LIB-${bookName}-${bookId}`);