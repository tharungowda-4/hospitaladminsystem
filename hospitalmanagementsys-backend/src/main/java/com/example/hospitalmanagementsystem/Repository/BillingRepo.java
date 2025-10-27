package com.example.hospitalmanagementsystem.Repository;


import com.example.hospitalmanagementsystem.Model.Billing;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface BillingRepo extends JpaRepository<Billing,Integer> {
}
