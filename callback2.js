function test1(){
    // console.log("안녕하세요!");
    return ()=>{
        console.log("안녕하세요");
    };
}

setTimeout(test1(), 3000); 
// 3초뒤 '안녕하세요' 출력이 되려면
// test1을 어떻게 수정해야될까?

