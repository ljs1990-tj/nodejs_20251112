function test1(cb, x, y){
    console.log("첫번째 숫자 : ", x);
    console.log("두번째 숫자 : ", y);
    // console.log("콜백 함수(두 값 덧셈) 결과 : ", x+y);
    cb(x, y);
}

function func1(x, y){
    console.log("콜백 함수(두 값 덧셈) 결과 : ", x+y);

}

function func2(x, y){
    console.log("뺄셈 : ", x-y);

}

test1(func1, 10, 20);
// test1(func1, 30, 50);
test1(func2, 30, 10);

test1((x,y)=>{
    console.log("곱셈 : ", x*y);
}, 30, 10);

// func1은 함수
// test1 호출 결과로
// '첫번째 숫자 : 10'
// '두번째 숫자 : 20'
// '콜백 함수(두 값 덧셈) 결과 : 30' 

// 위 3줄이 나오도록 test1, func1 함수 작성