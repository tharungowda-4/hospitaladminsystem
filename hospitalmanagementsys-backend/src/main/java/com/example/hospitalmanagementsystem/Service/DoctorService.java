package com.example.hospitalmanagementsystem.Service;


import com.example.hospitalmanagementsystem.Model.Doctor;
import com.example.hospitalmanagementsystem.Repository.DoctorRepo;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import javax.swing.*;

import java.util.List;
import java.util.Optional;

@Service
@Data
@AllArgsConstructor
@NoArgsConstructor
public class DoctorService {

    @Autowired
    private DoctorRepo drrepo;

    public List<Doctor> getalldr() {
        return drrepo.findAll();
    }

    public Optional<Doctor> getdrbyid(int idd) {
        return drrepo.findById(idd);
    }


    public void createdoct(Doctor doc) {
        drrepo.save(doc);
    }

    public void updatedoct(Doctor doc) {
        drrepo.save(doc);
    }

    public void removedoc(int idd) {
        drrepo.deleteById(idd);
    }
<<<<<<< HEAD

    public void deletedoc() {
        drrepo.deleteAll();
    }
=======
>>>>>>> 63533052b631c87622f95758941e8b2995085ebb
}
