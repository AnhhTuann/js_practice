//Bài 1: Phạm vi của biến

function testScope() {
  if (true) {
    var x = "tôi là var";
    let y = "tôi là let";
    const z = "tôi là const";
  }
  // lỗi ở đây vì y và z chỉ có phạm vi trong block if
  console.log(x);
  console.log(y); // ReferenceError: y is not defined
  console.log(z); // ReferenceError: z is not defined
}

testScope();

//Cách sửa
// Cách 1: đưa console.log vào trong block if
function testScope() {
  var x = "tôi là var";
  let y = "tôi là let";
  const z = "tôi là const";
  console.log(x);
  console.log(y);
  console.log(z);
}
//Cach 2: khai báo y và z ở phạm vi ngoài block if
function testScope() {
  let y;
  const z = "tôi là const";
  if (true) {
    var x = "tôi là var";
    y = "tôi là let";
  }
  console.log(x);
  console.log(y);
  console.log(z);
}
