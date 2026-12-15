const utenti= ["ciccioGamer", "icardi", "khaby", "rocco", "anna"];
const password= ["ciccio1", "wandanara", "tiktok", "siffredi33" , "tatangelo"];
function login(){
    let username;
    username=document.getElementById("username").value;
    let pw;
    pw=document.getElementById("password").value;
    console.log(username);
    console.log(pw);

    //verificare se l'indice dello USERNAME è uguale a quello della password, e allo stesso tempo che siano diversi da -1.
    console.log(utenti.indexOf(username));
    console.log(password.indexOf(pw));
    console.log(utenti.indexOf(username)!=-1);
    if(utenti.indexOf(username)==password.indexOf(pw) && utenti.indexOf(username)!=-1){
        //se sono uguali---->box verde
        success();
    }else{
        //sennò---> box rosso
        fail();
    }
}
function success(){
    let div;
    let p;
    div=document.getElementById("divResult");
    p=document.getElementById("pResult");
    div.classList.remove("d-none");
    p.innerHTML="Login Successful";
    div.classList.add("bg-success");
    div.classList.remove("bg-danger");
    
    
}
function fail(){
    let div;
    let p;
    div=document.getElementById("divResult");
    p=document.getElementById("pResult");
    div.classList.remove("d-none");
    p.innerHTML="Login Failed, user not registered.";
    div.classList.add("bg-danger");
    div.classList.remove("bg-success");
}
function occhio(){
    let occhio;
    occhio=document.getElementById("occhio");
    occhio.classList.toggle("bi-eye");
    occhio.classList.toggle("bi-eye-slash-fill");
}