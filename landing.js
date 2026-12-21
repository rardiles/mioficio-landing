const menu = document.querySelector("#menu");
const links = document.querySelector("#links");

function toggleMenu(open) {
  menu.setAttribute("aria-expanded", String(open));
  links.classList.toggle("open", open);
}

menu.addEventListener("click", () => toggleMenu(!links.classList.contains("open")));
document.addEventListener("click", (event) => {
  if (!menu.contains(event.target)) toggleMenu(false);
});
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && links.classList.contains("open")) {
    toggleMenu(false);
    menu.focus();
  }
});

const views = {
  quote: [document.querySelector("#caption").textContent, document.querySelector("#screen").alt],
  jobs: [
    "Carlos separa lo cotizado de los trabajos confirmados. Con el filtro «Por cobrar» encuentra las pegas que aún tienen saldo.",
    "Lista de trabajos con cliente, estado y saldo por cobrar",
  ],
  calendar: [
    "El lunes Carlos tiene dos visitas. A las 9 va a Maipú por una instalación eléctrica y a las 15 repara un calefón en La Florida.",
    "Agenda semanal con dos visitas programadas para el lunes",
  ],
  detail: [
    "Paula le adelantó $150.000 de los $350.000 acordados. Carlos gastó $140.000. Le quedan $10.000 en caja y $200.000 por cobrar.",
    "Instalación eléctrica con anticipo, gastos y saldo pendiente",
  ],
};
const options = document.querySelectorAll("[data-view]");
const screenImage = document.querySelector("#screen");
for (const button of options) {
  button.addEventListener("click", () => {
    const view = button.dataset.view;
    for (const other of options) other.setAttribute("aria-pressed", String(other === button));
    screenImage.src = "assets/" + view + ".webp";
    screenImage.alt = views[view][1];
    document.querySelector("#caption").textContent = views[view][0];
  });
}

const email = document.querySelector(".request").dataset.email.trim();
const apply = document.querySelector("#apply");
const hint = document.querySelector("#hint");
if (email) {
  const contact = document.createElement("a");
  contact.href = "mailto:" + email + "?subject=Piloto%20de%20Mi%20Oficio";
  contact.textContent = email;
  hint.replaceChildren(
    "Prepara tu solicitud y envíala a ",
    contact,
    ". Te contactaremos para contarte los detalles. Preparar el correo no te inscribe.",
  );
  apply.querySelector("use").setAttribute("href", "assets/iconos.svg#mail");
  apply.lastChild.textContent = " Preparar correo";
}
const job = document.querySelector("#job");
const feedback = document.querySelector(".feedback");
const message = document.querySelector("textarea");
job.addEventListener("input", () => {
  message.hidden = true;
  feedback.textContent = "";
});
apply.addEventListener("click", async () => {
  const trade = job.value.trim();
  const body =
    "Hola, me interesa participar en el piloto de Mi Oficio." +
    (trade ? " Mi oficio es " + trade + "." : "") +
    " ¿Me cuentan cómo participar?";
  if (email) {
    window.location.href =
      "mailto:" + email + "?subject=Piloto%20de%20Mi%20Oficio&body=" + encodeURIComponent(body);
    feedback.replaceChildren("Si tu correo no se abre, escribe a ");
    const contact = document.createElement("a");
    contact.href = "mailto:" + email + "?subject=Piloto%20de%20Mi%20Oficio";
    contact.textContent = email;
    feedback.append(contact, ".");
    feedback.scrollIntoView({
      block: "nearest",
      behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth",
    });
    return;
  }
  try {
    await navigator.clipboard.writeText(body);
    feedback.textContent = "Mensaje copiado. Envíalo a quien te invitó al piloto.";
  } catch {
    message.hidden = false;
    message.value = body;
    message.select();
    feedback.textContent = "Copia este mensaje y envíalo a quien te invitó.";
  }
});
