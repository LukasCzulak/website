import { useEffect, useRef, useState } from "react";
import {
  Text,
  Select,
  Button,
  MultiSelect,
  Checkbox,
  Paper,
} from "@mantine/core";
import {
  getAllPersonConfirmations,
  getAllPersonRestrictions,
  getPersonWichtelData,
  savePersonAssignments,
  savePersonConfirmation,
  savePersonRestrictions,
} from "../api/personService";

const allPeople = ["Anke", "Leonie", "Mario", "Renate", "Sarah"];

function shuffle(items) {
  const shuffledItems = [...items];
  for (let i = shuffledItems.length - 1; i > 0; i--) {
    const randomIndex = Math.floor(Math.random() * (i + 1));
    [shuffledItems[i], shuffledItems[randomIndex]] = [
      shuffledItems[randomIndex],
      shuffledItems[i],
    ];
  }
  return shuffledItems;
}

function createAssignments(participants, restrictionsByPerson) {
  const assignments = [];
  const assignedRecipients = new Set();

  function assign(remainingGivers) {
    if (remainingGivers.length === 0) {
      return true;
    }

    const giverOptions = remainingGivers
      .map((giver) => ({
        giver,
        recipients: shuffle(
          participants.filter(
            (recipient) =>
              recipient !== giver &&
              !assignedRecipients.has(recipient) &&
              !(restrictionsByPerson[giver] || []).includes(recipient),
          ),
        ),
      }))
      .sort(
        (first, second) => first.recipients.length - second.recipients.length,
      );

    const { giver, recipients } = giverOptions[0];
    for (const recipient of recipients) {
      assignedRecipients.add(recipient);
      assignments.push({ giver, recipient });

      if (assign(remainingGivers.filter((person) => person !== giver))) {
        return true;
      }

      assignments.pop();
      assignedRecipients.delete(recipient);
    }

    return false;
  }

  return assign(participants) ? assignments : null;
}

export function Wichteln() {
  const [person, setPerson] = useState(() => {
    return localStorage.getItem("person") || "";
  });
  const [lockin, setLockin] = useState(false);
  const [zuordnung, setZuordnung] = useState([]);
  const [isSaving, setIsSaving] = useState(false);
  const [assignmentError, setAssignmentError] = useState("");
  const [isLoadingAssignment, setIsLoadingAssignment] = useState(false);
  const [isSavingPersonData, setIsSavingPersonData] = useState(false);
  const [isLoadingConfirmations, setIsLoadingConfirmations] = useState(true);
  const [confirmationError, setConfirmationError] = useState("");
  const [hasLoadedPersonData, setHasLoadedPersonData] = useState(false);

  const [isAdmin, setIsAdmin] = useState(() => {
    const savedPerson = localStorage.getItem("person");
    return savedPerson === "Sarah" || savedPerson === "Anke";
  });

  const [excludedPeople, setExcludedPeople] = useState([]);
  const [selectionConfirmed, setSelectionConfirmed] = useState(false);
  const [restrictionsSaved, setRestrictionsSaved] = useState(false);
  const [personConfirmations, setPersonConfirmations] = useState({});
  const personUpdateQueue = useRef(Promise.resolve());
  const personUpdateRequestId = useRef(0);

  useEffect(() => {
    if (!person || lockin || localStorage.getItem("person") !== person) {
      return;
    }

    let isCurrent = true;
    setIsLoadingAssignment(true);
    setAssignmentError("");

    getPersonWichtelData(person)
      .then(
        ({
          recipient,
          excludedPeople: savedExcludedPeople,
          selectionConfirmed: savedSelectionConfirmed,
        }) => {
          if (isCurrent) {
            setZuordnung(recipient ? [{ giver: person, recipient }] : []);
            setExcludedPeople(savedExcludedPeople);
            setSelectionConfirmed(savedSelectionConfirmed);
            setRestrictionsSaved(true);
            setHasLoadedPersonData(true);
          }
        },
      )
      .catch((error) => {
        if (isCurrent) {
          setAssignmentError(
            error instanceof Error
              ? error.message
              : "Zuordnung konnte nicht geladen werden.",
          );
        }
      })
      .finally(() => {
        if (isCurrent) {
          setIsLoadingAssignment(false);
        }
      });

    return () => {
      isCurrent = false;
    };
  }, [person, lockin]);

  useEffect(() => {
    let isCurrent = true;
    let timeoutId;

    const refreshConfirmations = async () => {
      try {
        const confirmations = await getAllPersonConfirmations();
        if (isCurrent) {
          setPersonConfirmations(confirmations);
          setConfirmationError("");
        }
      } catch (error) {
        if (isCurrent) {
          setConfirmationError(
            error instanceof Error
              ? error.message
              : "Bestätigungen konnten nicht geladen werden.",
          );
        }
      } finally {
        if (isCurrent) {
          setIsLoadingConfirmations(false);
          timeoutId = window.setTimeout(refreshConfirmations, 5000);
        }
      }
    };

    refreshConfirmations();
    return () => {
      isCurrent = false;
      window.clearTimeout(timeoutId);
    };
  }, []);

  const allPeopleConfirmed = allPeople.every(
    (name) => personConfirmations[name] === true,
  );

  const handleSelect = () => {
    setLockin(true);
  };

  const handleCancel = (e) => {
    setLockin(false);
    setPerson("");
  };

  const handleSubmit = () => {
    setLockin(false);
    localStorage.setItem("person", person);
    if (person == "Sarah" || person == "Anke") {
      setIsAdmin(true);
    }
  };

  const handleExcludedPeopleChange = (nextExcludedPeople) => {
    setExcludedPeople(nextExcludedPeople);
    setSelectionConfirmed(false);
    setRestrictionsSaved(false);
    setPersonConfirmations((current) => ({ ...current, [person]: false }));
    setAssignmentError("");
    setIsSavingPersonData(true);
    const requestId = ++personUpdateRequestId.current;

    const saveRequest = personUpdateQueue.current
      .catch(() => {})
      .then(() => savePersonRestrictions(person, nextExcludedPeople));
    personUpdateQueue.current = saveRequest;

    saveRequest.then(
      () => {
        if (personUpdateRequestId.current === requestId) {
          setIsSavingPersonData(false);
          setRestrictionsSaved(true);
        }
      },
      (error) => {
        if (personUpdateRequestId.current === requestId) {
          setIsSavingPersonData(false);
          setAssignmentError(
            error instanceof Error
              ? error.message
              : "Ausschlüsse konnten nicht gespeichert werden.",
          );
        }
      },
    );
  };

  const handleConfirmationChange = (event) => {
    const confirmed = event.currentTarget.checked;
    const previousValue = selectionConfirmed;
    const requestId = ++personUpdateRequestId.current;

    setSelectionConfirmed(confirmed);
    if (!confirmed) {
      setPersonConfirmations((current) => ({ ...current, [person]: false }));
    }
    setAssignmentError("");
    setIsSavingPersonData(true);

    const saveRequest = personUpdateQueue.current
      .catch(() => {})
      .then(() => savePersonConfirmation(person, confirmed));
    personUpdateQueue.current = saveRequest;

    saveRequest.then(
      () => {
        if (personUpdateRequestId.current === requestId) {
          setIsSavingPersonData(false);
          setPersonConfirmations((current) => ({
            ...current,
            [person]: confirmed,
          }));
        }
      },
      (error) => {
        if (personUpdateRequestId.current === requestId) {
          setIsSavingPersonData(false);
          setSelectionConfirmed(previousValue);
          setPersonConfirmations((current) => ({
            ...current,
            [person]: previousValue,
          }));
          setAssignmentError(
            error instanceof Error
              ? error.message
              : "Bestätigung konnte nicht gespeichert werden.",
          );
        }
      },
    );
  };

  const handleZuordnung = async () => {
    if (!allPeopleConfirmed || isLoadingConfirmations) {
      return;
    }

    const participants = allPeople;

    setIsSaving(true);
    setAssignmentError("");
    try {
      await personUpdateQueue.current;

      if (participants.length < 2) {
        setZuordnung([]);
        setAssignmentError(
          "Für eine Zuordnung werden mindestens zwei Personen benötigt.",
        );
        return;
      }

      const restrictionsByPerson = await getAllPersonRestrictions();
      const assignments = createAssignments(participants, restrictionsByPerson);
      if (!assignments) {
        setZuordnung([]);
        setAssignmentError(
          "Mit diesen Ausschlüssen ist keine gültige Zuordnung möglich.",
        );
        return;
      }

      await savePersonAssignments(assignments);
      setZuordnung(assignments);
    } catch (error) {
      setAssignmentError(
        error instanceof Error
          ? error.message
          : "Zuordnung konnte nicht gespeichert werden.",
      );
    } finally {
      setIsSaving(false);
    }
  };

  const eigeneZuordnung = zuordnung.find(({ giver }) => giver === person);
  const isAssignmentDisabled =
    !allPeopleConfirmed || isLoadingConfirmations || isSavingPersonData;

  return (
    <Paper
      bg="#064012"
      c="white"
      radius={0}
      style={{
        position: "fixed",
        inset: 0,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        overflowY: "auto",
        textAlign: "center",
      }}
    >
      <div style={{ width: "100%", maxWidth: "480px", padding: "24px" }}>
        {!person && (
          <Select
            label="Wer bist du?"
            placeholder="Wähle aus, wer du bist"
            data={allPeople}
            onOptionSubmit={handleSelect}
            onChange={(value) => setPerson(value)}
            styles={{
              label: {
                color: "#f7e7bd",
                fontSize: "2rem",
                fontWeight: 700,
              },
              input: {
                backgroundColor: "#f7e7bd",
                borderColor: "#f7e7bd",
                color: "#780404",
              },
              dropdown: {
                backgroundColor: "#f7e7bd",
                border: "1px solid #780404",
              },
              option: {
                color: "#780404",
              },
            }}
          />
        )}

        {lockin && (
          <>
            <Text c="#f7e7bd" mb="10px" size="1.5rem" fw="400">
              Bist du {person}? Du kannst es nicht meht ändern.{" "}
            </Text>
            <Button bg="#f7e7bd" c="#780404" m="10px" onClick={handleSubmit}>
              Ja
            </Button>
            <Button bg="#780404" c="#f7e7bd" m="10px" onClick={handleCancel}>
              Nein
            </Button>
          </>
        )}

        {!lockin && person && (
          <>
            {isLoadingAssignment && (
              <Text c="#f7e7bd">Zuordnung wird geladen ...</Text>
            )}
            {!eigeneZuordnung && (
              <>
                <MultiSelect
                  label="Wen möchtest du nicht ziehen?"
                  placeholder="Wähle die Personen aus, die du nicht beschenken möchtest"
                  data={allPeople.filter((name) => name !== person)}
                  value={excludedPeople}
                  onChange={handleExcludedPeopleChange}
                  clearable
                  disabled={
                    !hasLoadedPersonData || isLoadingAssignment || isSaving
                  }
                  mb="20px"
                  styles={{
                    label: {
                      color: "#f7e7bd",
                      fontSize: "1.5rem",
                      fontWeight: 700,
                      marginBottom: "20px",
                    },
                    input: {
                      backgroundColor: "#f7e7bd",
                      borderColor: "#f7e7bd",
                      color: "#780404",
                    },
                    dropdown: {
                      backgroundColor: "#f7e7bd",
                      border: "1px solid #780404",
                    },
                    option: {
                      color: "#780404",
                    },
                  }}
                />
                <Checkbox
                  label="Ich bin bereit zum Wichteln"
                  color="#780404"
                  checked={selectionConfirmed}
                  onChange={handleConfirmationChange}
                  disabled={
                    !hasLoadedPersonData ||
                    !restrictionsSaved ||
                    isLoadingAssignment ||
                    isSavingPersonData ||
                    isSaving
                  }
                  mb="20px"
                  styles={{
                    input: {
                      backgroundColor: selectionConfirmed
                        ? undefined
                        : "#f7e7bd",
                      borderColor: selectionConfirmed ? undefined : "#f7e7bd",
                    },
                    label: {
                      color: "#f7e7bd",
                      fontSize: "1rem",
                      fontWeight: 400,
                    },
                  }}
                />
              </>
            )}
            {isSavingPersonData && (
              <Text c="#f7e7bd">Wichtel-Auswahl wird gespeichert ...</Text>
            )}
            {isAdmin && (
              <>
                {!allPeopleConfirmed && (
                  <Text c="#f7e7bd" mb="20px">
                    Warte auf Bestätigungen (
                    {
                      allPeople.filter((name) => personConfirmations[name])
                        .length
                    }
                    /{allPeople.length})
                  </Text>
                )}
                {!eigeneZuordnung && (
                  <Button
                    onClick={handleZuordnung}
                    loading={isSaving}
                    disabled={isAssignmentDisabled}
                    bg={isAssignmentDisabled ? "#f7e7bd" : "#780404"}
                    c={isAssignmentDisabled ? "#780404" : "#f7e7bd"}
                  >
                    Starte Zuordnung
                  </Button>
                )}
              </>
            )}
            {confirmationError && <Text c="red">{confirmationError}</Text>}
            {assignmentError && <Text c="red">{assignmentError}</Text>}
            {eigeneZuordnung && (
              <Text c="#f7e7bd" fw="700" size="2rem">
                Du beschenkst {eigeneZuordnung.recipient}.
              </Text>
            )}
          </>
        )}
      </div>
    </Paper>
  );
}
