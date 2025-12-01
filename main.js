  function getUsers() { return JSON.parse(localStorage.getItem("users") || "{}"); }
    function setUsers(u) { localStorage.setItem("users", JSON.stringify(u)); }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const passRegex = /^(?=.*[A-Za-z])(?=.*\d)[A-Za-z\d]{6,}$/;

    function togglePass(id) {
      const input = document.getElementById(id);
      input.type = input.type === "password" ? "text" : "password";
    }

    function register() {
      const email = reg_email.value.trim();
      const pass = reg_pass.value;
      const users = getUsers();
      if (!emailRegex.test(email)) return reg_msg.textContent="Email inválido";
      if (!passRegex.test(pass)) return reg_msg.textContent="Contraseña: mínimo 6 caracteres, al menos una letra y un número";
      if (users[email]) return reg_msg.textContent="Ya existe ese usuario";
      users[email] = { pass, attempts: 0, blockedUntil: 0 };
      setUsers(users);
      reg_msg.textContent="Registrado correctamente";
      reg_msg.className="msg ok";
    }

    function login() {
      const email = log_email.value.trim();
      const pass = log_pass.value;
      const users = getUsers();
      const u = users[email];
      if (!u) return log_msg.textContent="Usuario no encontrado";

      if (Date.now() < u.blockedUntil) {
        log_msg.textContent="Cuenta bloqueada, espera unos segundos";
        log_msg.className="msg err";
        return;
      }

      if (u.pass === pass) {
        u.attempts = 0;
        setUsers(users);
        log_msg.textContent="Login exitoso";
        log_msg.className="msg ok";
      } else {
        u.attempts++;
        if (u.attempts >= 3) {
          u.blockedUntil = Date.now() + 10000; 
          u.attempts = 0;
          log_msg.textContent="Demasiados intentos. Bloqueado 10s.";
        } else {
          log_msg.textContent="Contraseña incorrecta. Intento " + u.attempts;
        }
        log_msg.className="msg err";
        setUsers(users);
      }
    }

    function reset() {
      const email = rec_email.value.trim();
      const newpass = rec_newpass.value;
      const users = getUsers();
      if (!users[email]) {
        rec_msg.textContent="Usuario no encontrado";
        rec_msg.className="msg err";
        return;
      }
      if (!passRegex.test(newpass)) {
        rec_msg.textContent="Contraseña inválida (mínimo 6 caracteres, letra y número)";
        rec_msg.className="msg err";
        return;
      }
      users[email].pass = newpass;
      setUsers(users);
      rec_msg.textContent="Contraseña actualizada";
      rec_msg.className="msg ok";
    }