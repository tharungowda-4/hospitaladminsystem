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
public class Doctor {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name = "Doctor_id")
    private int id;
    private String name;
    private String Specialist;
    private int experience;
<<<<<<< HEAD
    private String description;
=======
>>>>>>> 63533052b631c87622f95758941e8b2995085ebb
}
