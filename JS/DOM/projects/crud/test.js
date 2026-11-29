let a = 20;

function fun1() {
  console.log(a);
}

function fun2() {
  a = 30;
  console.log(a);
  fun1();
}

fun2();
