let API_URL = "http://localhost:8080";

if (import.meta.env.VITE_API_URL) {
  API_URL = import.meta.env.VITE_API_URL.startsWith("http")
    ? import.meta.env.VITE_API_URL
    : "https://" + import.meta.env.VITE_API_URL;
}

export async function getPersonWichtelData(personId) {
  const res = await fetch(
    `${API_URL}/api/person/${encodeURIComponent(personId)}`,
  );

  if (!res.ok) {
    const errorData = await res.text();
    throw new Error(
      `Personendaten konnten nicht geladen werden: ${res.status} - ${errorData}`,
    );
  }

  const { hat, nicht = [], auswahlBestaetigt = false } = await res.json();
  return {
    recipient: hat,
    excludedPeople: nicht,
    selectionConfirmed: auswahlBestaetigt,
  };
}

export async function getAllPersonRestrictions() {
  const res = await fetch(`${API_URL}/api/person/nicht`);

  if (!res.ok) {
    const errorData = await res.text();
    throw new Error(
      `Ausschlüsse konnten nicht geladen werden: ${res.status} - ${errorData}`,
    );
  }

  return res.json();
}

export async function getAllPersonConfirmations() {
  const res = await fetch(`${API_URL}/api/person/bestaetigungen`);

  if (!res.ok) {
    const errorData = await res.text();
    throw new Error(
      `Bestätigungen konnten nicht geladen werden: ${res.status} - ${errorData}`,
    );
  }

  return res.json();
}

export async function savePersonRestrictions(personId, excludedPeople) {
  const res = await fetch(
    `${API_URL}/api/person/${encodeURIComponent(personId)}/nicht`,
    {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(excludedPeople),
    },
  );

  if (!res.ok) {
    const errorData = await res.text();
    throw new Error(
      `Ausschlüsse konnten nicht gespeichert werden: ${res.status} - ${errorData}`,
    );
  }
}

export async function savePersonConfirmation(personId, confirmed) {
  const res = await fetch(
    `${API_URL}/api/person/${encodeURIComponent(personId)}/bestaetigung`,
    {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(confirmed),
    },
  );

  if (!res.ok) {
    const errorData = await res.text();
    throw new Error(
      `Bestätigung konnte nicht gespeichert werden: ${res.status} - ${errorData}`,
    );
  }
}

export async function savePersonAssignments(assignments) {
  const assignmentMap = Object.fromEntries(
    assignments.map(({ giver, recipient }) => [giver, recipient]),
  );
  const res = await fetch(`${API_URL}/api/person/zuordnung`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(assignmentMap),
  });

  if (!res.ok) {
    const errorData = await res.text();
    throw new Error(`Zuordnung konnte nicht gespeichert werden: ${res.status} - ${errorData}`);
  }
}
