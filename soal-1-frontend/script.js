document.getElementById("form").addEventListener("submit",function(e){
	e.preventDefault();

	let name = document.getElementById("name").value;
	let email = document.getElementById("email").value;
	let pass = document.getElementById("password").value;
	let confirm = document.getElementById("confirm").value;
	let msg = document.getElementById("message");

	// Reset pesan
	msg.innerHTML = "";
	msg.style.color = "red";

	// Validasi nama
	if(name.trim() === ""){
		msg.innerHTML = "Nama harus diisi";
		return;
	}

	// Validasi email
	const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
	if(!emailPattern.test(email)){
		msg.innerHTML = "Email tidak valid";
		return;
	}

	// Validasi password minimal 8 karakter
	if(pass.length < 8){
		msg.innerHTML="Password minimal 8 karakter";
		return;
	}

	// Validasi konfirmasi password
	if(pass !== confirm){
		msg.innerHTML="Konfirmasi password tidak cocok";
		return;
	}

	// Jika semua valid
	msg.innerHTML="Pendaftaran Berhasil";
	msg.style.color="green";
});