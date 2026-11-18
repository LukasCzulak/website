package com.example.demo.Person;

import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;
import reactor.core.publisher.Flux;
import reactor.core.publisher.Mono;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/person")
@CrossOrigin(origins = "*")
public class PersonController {

    private final PersonService service;

    public PersonController(PersonService service) {
        this.service = service;
    }

    @GetMapping
    public Flux<Person> getAll() {
        return service.getAll();
    }

    @GetMapping("/{personId}")
    public Mono<Person> getPerson(@PathVariable String personId) {
        return service.getPerson(personId);
    }

    @GetMapping("/nicht")
    public Mono<Map<String, List<String>>> getAllNicht() {
        return service.getAllNicht();
    }

    @GetMapping("/bestaetigungen")
    public Mono<Map<String, Boolean>> getAllBestaetigungen() {
        return service.getAllBestaetigungen();
    }

    @PutMapping("/{personId}/nicht")
    public Mono<Void> saveNicht(
            @PathVariable String personId,
            @RequestBody List<String> excludedPeople) {
        return service.saveNicht(personId, excludedPeople);
    }

    @PutMapping("/{personId}/bestaetigung")
    public Mono<Void> saveBestaetigung(
            @PathVariable String personId,
            @RequestBody boolean confirmed) {
        return service.saveBestaetigung(personId, confirmed);
    }

    @GetMapping("/{personId}/zuordnung")
    public Mono<Map<String, String>> getZuordnung(@PathVariable String personId) {
        return service.getZuordnung(personId)
                .map(recipient -> Map.of("recipient", recipient))
                .defaultIfEmpty(Map.of("recipient", ""));
    }

    @PostMapping
    public Mono<Person> create(@RequestBody Person person) {
        return service.save(person);
    }

    @PutMapping("/zuordnung")
    public Mono<Void> saveZuordnung(@RequestBody Map<String, String> assignments) {
        return service.saveZuordnung(assignments);
    }
}
