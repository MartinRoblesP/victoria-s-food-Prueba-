const hoy = new Date()
  .toLocaleDateString("es-ES", { weekday: "long" })
  .toLowerCase()
  .normalize("NFD")
  .replace(/[\u0300-\u036f]/g, "");

firebase.database().ref("menu/" + hoy)
  .once("value")
  .then(snapshot => {
    const datos = snapshot.val();

    document.getElementById("nombrePlato").innerText = datos.plato;
    document.getElementById("precioPlato").innerText = "S/ " + datos.precio;
    document.getElementById("imagenPlato").src = datos.imagen;
  });
