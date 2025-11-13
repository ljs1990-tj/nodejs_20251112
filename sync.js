// console.log(1);
// setTimeout(()=>{
//    console.log(2); 
// }, 3000);
// console.log(3);

// 1. 1초뒤에 1 출력
// 2. 1번 끝난 후 1초뒤에 2 출력
// 3. 2번 끝난 후 1초뒤에 3 출력



setTimeout(()=>{
    console.log(1);
    setTimeout(()=>{
        console.log(2);
        setTimeout(()=>{
            console.log(3);
        }, 1000);
    }, 1000);
}, 1000);



