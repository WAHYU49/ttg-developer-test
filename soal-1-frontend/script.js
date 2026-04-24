document.getElementById("form").addEventListener("submit",function(e){
e.preventDefault();

let email=document.getElementById("email").value;
let pass=document.getElementById("password").value;
let confirm=document.getElementById("confirm").value;
let msg=document.getElementById("msg");

if(pass.length < 8){
msg.innerHTML="Password minimal 8 karakter";
msg.style.color="red";
return;
}

if(pass !== confirm){
msg.innerHTML="Password tidak cocok";
msg.style.color="red";
return;
}

msg.innerHTML="Pendaftaran Berhasil";
msg.style.color="green";
});