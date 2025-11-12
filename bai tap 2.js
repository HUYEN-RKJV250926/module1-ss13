let arr = [1, 2, 3, 4, 5, 6, 7, 8];
let search = Number(prompt('Nhập vào số cần tìm: '));
let XNumber = false;
for (let i = 0; i < arr.lenght; i++)
{if (arr[i] === search){XNumber = true;}}
if (XNumber)
{alert('Bingo');}
else{alert('Chúc bạn may mắn lần sau');}