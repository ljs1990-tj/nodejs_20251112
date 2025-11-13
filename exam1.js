

// test1();

let var1 = 1;
let var2 = "홍길동";
let var3 = true;
let var4 = [1,2,3,4];
let var5 = {age : 30, name : "홍길동"};

// js에서는 변수에 함수(function)을 담을 수 있다.
function test1(){
    console.log("테스트 1");
}
let test2 = function(){
    console.log("테스트 2");
}
let test3 = () => {
    console.log("테스트 3");
}
// 중괄호{} 안의 내용이 1줄일 때
let test4 = () => console.log("테스트 4");

test1();
test2();
test3();
test4();