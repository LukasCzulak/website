package com.example.demo.Person;

import java.util.List;

import com.google.cloud.firestore.annotation.DocumentId;
import lombok.Data;

@Data
public class Person {

    @DocumentId
    private String id;

    private String hat;
    private List<String> nicht;
    private boolean auswahlBestaetigt;
}