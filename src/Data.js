
export function getRegistrations() {
  const registrations = localStorage.getItem("registrations");

  return registrations ? JSON.parse(registrations) : [];
}

export function saveRegistration(registration) {
  const registrations = getRegistrations();

  registrations.push(registration);

  localStorage.setItem(
    "registrations",
    JSON.stringify(registrations)
  );
}
