
function disp(val){
    document.getElementById("dis").value+=val;
}

function calc(){
    let data=document.getElementById("dis").value;
    let res=eval(data);
    document.getElementById("dis").value=res;
}

function clr(){
    document.getElementById("dis").value='';
}

function toggle(){
    let n =document.getElementById("dis").value;
    let newN=n*-1;
    document.getElementById("dis").value=newN;
}
