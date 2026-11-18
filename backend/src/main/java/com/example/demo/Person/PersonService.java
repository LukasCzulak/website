package com.example.demo.Person;

import com.google.cloud.firestore.Firestore;
import com.google.cloud.firestore.SetOptions;
import com.google.cloud.firestore.WriteBatch;
import org.springframework.stereotype.Service;
import reactor.core.publisher.Flux;
import reactor.core.publisher.Mono;

import java.util.ArrayList;
import java.util.HashSet;
import java.util.LinkedHashSet;
import java.util.List;
import java.util.Map;
import java.util.Set;

@Service
public class PersonService {

    private static final String COLLECTION_NAME = "Person";
    private static final Set<String> WICHTEL_PARTICIPANTS =
            Set.of("Anke", "Leonie", "Mario", "Renate", "Sarah");

    private final Firestore firestore;

    public PersonService(Firestore firestore) {
        this.firestore = firestore;
    }

    public Flux<Person> getAll() {
        return Flux.create(sink -> {
            try {
                firestore.collection(COLLECTION_NAME).get().get()
                        .getDocuments()
                        .forEach(document -> sink.next(document.toObject(Person.class)));
                sink.complete();
            } catch (Exception e) {
                sink.error(e);
            }
        });
    }

    public Mono<Person> save(Person person) {
        return Mono.fromCallable(() -> {
            var collection = firestore.collection(COLLECTION_NAME);
            var document = person.getId() == null || person.getId().isBlank()
                    ? collection.document()
                    : collection.document(person.getId());

            person.setId(document.getId());
            document.set(person).get();
            return person;
        });
    }

    public Mono<Person> getPerson(String personId) {
        return Mono.fromCallable(() -> {
            Person person = firestore.collection(COLLECTION_NAME)
                    .document(personId)
                    .get()
                    .get()
                    .toObject(Person.class);
            if (person == null) {
                person = new Person();
                person.setId(personId);
            }
            if (person.getNicht() == null) {
                person.setNicht(List.of());
            }
            return person;
        });
    }

    public Mono<Map<String, List<String>>> getAllNicht() {
        return getAll().collectMap(
                Person::getId,
                person -> person.getNicht() == null ? List.of() : person.getNicht());
    }

    public Mono<Map<String, Boolean>> getAllBestaetigungen() {
        return getAll().collectMap(Person::getId, Person::isAuswahlBestaetigt);
    }

    public Mono<Void> saveNicht(String personId, List<String> excludedPeople) {
        return Mono.fromCallable(() -> {
            if (personId == null || personId.isBlank() || excludedPeople == null) {
                throw new IllegalArgumentException("Person und Ausschlüsse müssen angegeben sein.");
            }

            Set<String> uniqueExclusions = new LinkedHashSet<>();
            for (String excludedPerson : excludedPeople) {
                if (excludedPerson == null || excludedPerson.isBlank()) {
                    throw new IllegalArgumentException("Ausgeschlossene Personen dürfen nicht leer sein.");
                }
                if (personId.equals(excludedPerson)) {
                    throw new IllegalArgumentException("Eine Person kann sich nicht selbst ausschließen.");
                }
                uniqueExclusions.add(excludedPerson);
            }

            firestore.collection(COLLECTION_NAME)
                    .document(personId)
                    .set(Map.of(
                            "nicht", new ArrayList<>(uniqueExclusions),
                            "auswahlBestaetigt", false),
                            SetOptions.merge())
                    .get();
            return Boolean.TRUE;
        }).then();
    }

    public Mono<Void> saveBestaetigung(String personId, boolean confirmed) {
        return Mono.fromCallable(() -> {
            if (personId == null || personId.isBlank()) {
                throw new IllegalArgumentException("Person muss angegeben sein.");
            }

            firestore.collection(COLLECTION_NAME)
                    .document(personId)
                    .set(Map.of("auswahlBestaetigt", confirmed), SetOptions.merge())
                    .get();
            return Boolean.TRUE;
        }).then();
    }

    public Mono<String> getZuordnung(String personId) {
        return Mono.fromCallable(() -> firestore.collection(COLLECTION_NAME)
                .document(personId)
                .get()
                .get()
                .getString("hat"));
    }

    public Mono<Void> saveZuordnung(Map<String, String> assignments) {
        return Mono.fromCallable(() -> {
            if (assignments == null || assignments.size() < 2) {
                throw new IllegalArgumentException("Mindestens zwei Personen werden benötigt.");
            }
            if (!assignments.keySet().equals(WICHTEL_PARTICIPANTS)) {
                throw new IllegalArgumentException(
                        "Die Zuordnung muss alle Wichtel-Teilnehmer enthalten.");
            }

            Set<String> recipients = new HashSet<>();
            assignments.forEach((personId, recipient) -> {
                if (personId == null || personId.isBlank()
                        || recipient == null || recipient.isBlank()) {
                    throw new IllegalArgumentException("Person und Recipient dürfen nicht leer sein.");
                }
                if (personId.equals(recipient)) {
                    throw new IllegalArgumentException("Eine Person kann sich nicht selbst beschenken.");
                }
                if (!recipients.add(recipient)) {
                    throw new IllegalArgumentException("Jeder Recipient darf nur einmal zugeordnet werden.");
                }
            });

            if (!recipients.equals(assignments.keySet())) {
                throw new IllegalArgumentException("Die Zuordnung muss dieselben Personen enthalten.");
            }

            assignments.forEach((personId, recipient) -> {
                try {
                    Person person = firestore.collection(COLLECTION_NAME)
                            .document(personId)
                            .get()
                            .get()
                            .toObject(Person.class);
                    if (person == null || !person.isAuswahlBestaetigt()) {
                        throw new IllegalArgumentException(
                                "Noch nicht alle Personen haben ihre Auswahl bestätigt.");
                    }
                    if (person.getNicht() != null && person.getNicht().contains(recipient)) {
                        throw new IllegalArgumentException(
                                personId + " darf " + recipient + " nicht beschenken.");
                    }
                } catch (IllegalArgumentException e) {
                    throw e;
                } catch (Exception e) {
                    throw new IllegalStateException(
                            "Ausschlüsse konnten nicht geprüft werden.", e);
                }
            });

            WriteBatch batch = firestore.batch();
            assignments.forEach((personId, recipient) ->
                    batch.set(
                            firestore.collection(COLLECTION_NAME).document(personId),
                            Map.of("hat", recipient),
                            SetOptions.merge()
                    ));
            batch.commit().get();
            return Boolean.TRUE;
        }).then();
    }
}
