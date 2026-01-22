package com.example.hospitalmanagementsystem;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.boot.autoconfigure.domain.EntityScan;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RestController;

@SpringBootApplication


public class HospitalmanagementsystemApplication {

	public static void main(String[] args) {

		SpringApplication.run(HospitalmanagementsystemApplication.class, args);


	}


}
