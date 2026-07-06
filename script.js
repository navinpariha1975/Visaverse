const form = document.querySelector("#contactForm");
const note = document.querySelector("#formNote");

form.addEventListener("submit", (event) => {
  event.preventDefault();

  const data = new FormData(form);
  const name = data.get("name") || "";
  const company = data.get("company") || "";
  const requirement = data.get("requirement") || "";
  const subject = encodeURIComponent("Manpower recruitment inquiry for Visaverse");
  const body = encodeURIComponent(
    `Name: ${name}\nCompany: ${company}\n\nRequirement:\n${requirement}`
  );

  note.textContent = "Opening your email app with the inquiry details.";
  window.location.href = `mailto:navin.parihar3107@gmail.com?subject=${subject}&body=${body}`;
});
