package com.example.hospitalmanagementsystem.Service;


import com.example.hospitalmanagementsystem.Model.Patient;
import com.example.hospitalmanagementsystem.Repository.PatientRepo;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;


import java.util.List;
import java.util.Optional;

@Service
@Data
@AllArgsConstructor
@NoArgsConstructor
public class PatientService {

    @Autowired
    private PatientRepo ptrepo;

    public Optional<Patient> getpatbyid(int idd) {
        return ptrepo.findById(idd);
    }

    public List<Patient> getallpat() {
        return ptrepo.findAll();
    }

<<<<<<< HEAD
    public Patient createpatient(Patient pat) {
        return ptrepo.save(pat);
=======
    public void createpatient(Patient pat) {
        ptrepo.save(pat);
>>>>>>> 63533052b631c87622f95758941e8b2995085ebb
    }

    public void updatepatient(Patient pat) {
        ptrepo.save(pat);
    }

    public void deletepat(int idd) {
        ptrepo.deleteById(idd);
    }
<<<<<<< HEAD

    public void deleteallpat() {
        ptrepo.deleteAll();
    }
=======
>>>>>>> 63533052b631c87622f95758941e8b2995085ebb
}
