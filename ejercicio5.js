const readline = require("readline");

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
});

rl.question("Ingresa tu rol (admin/invitado): ", (rol) => {
  rl.question("Ingresa la hora (0 a 23): ", (entrada) => {
    const hora = Number(entrada);
    const rolLimpio = rol.trim().toLowerCase();
    let mensaje;

    if (rolLimpio === "admin" && Number.isInteger(hora) && hora >= 0 && hora <= 23) {
      mensaje = "Acceso Permitido";
    } else if (rolLimpio === "invitado" && Number.isInteger(hora) && hora >= 8 && hora <= 18) {
      mensaje = "Acceso Permitido";
    } else {
      mensaje = "Acceso Denegado";
    }

    console.log(mensaje);
    rl.close();
  });
});
