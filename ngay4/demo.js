let a = 420;
function ham1(){
    let b = 100;
    console.log(a);
    console.log(b);
}
function ham2(){
    let c = 200;
    console.log(a);
    console.log(c);
    function ham2_1(){
        let d = 300;
        console.log(a);
        //console.log(b); // b is not defined
        console.log(c);
        console.log(d);
    }
}
function ham3(){
    let e = 500;
    console.log(a);
    //console.log(c); // c is not defined
    //console.log(d); // d is not defined
    console.log(e);
}
ham1();
ham2();
ham3();
console.log(a);
//console.log(b); // b is not defined
//console.log(c); // c is not defined
//console.log(d); // d is not defined
//console.log(e); // e is not defined
