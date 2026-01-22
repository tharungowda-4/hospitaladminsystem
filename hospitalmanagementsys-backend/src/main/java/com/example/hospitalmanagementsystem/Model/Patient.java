package com.example.hospitalmanagementsystem.Model;

import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Entity
@Data
@Builder
@AllArgsConstructor
@NoArgsConstructor
public class Patient {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name = "Patient_id")
    private int id;
    private String name;
    private String gender;
    private String illness;
<<<<<<< HEAD
    private int age;
    private String Phonenum;
    private boolean verified;
=======
>>>>>>> 63533052b631c87622f95758941e8b2995085ebb
}
