package com.example.hospitalmanagementsystem.Controller;


import com.example.hospitalmanagementsystem.Model.Appointment;
import com.example.hospitalmanagementsystem.Model.Patient;
import com.example.hospitalmanagementsystem.Service.PatientService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.util.pattern.PathPattern;

import java.util.List;

@CrossOrigin(origins = "http://localhost:3000")
@RestController
@RequestMapping("/api/v1/patient")
public class PatientController {

    @Autowired
    private PatientService ptsrc;

    @GetMapping("/getallpatients")
    public List<Patient> getallpat(){
        return ptsrc.getallpat();
    }

    @GetMapping("/getpatient/{id}")
    public Patient getpatbyid(@PathVariable ("id") int idd){
        return ptsrc.getpatbyid(idd).orElse(null);
    }

    @PostMapping("/createpatient")
    public String createpatient(@RequestBody Patient pat){
        ptsrc.createpatient(pat);
        return "Created Successfully";
    }

<<<<<<< HEAD
    @PostMapping("/verify/{id}/{code}")
    public String verifyPatient(@PathVariable("id") int id, @PathVariable("code") String code) {
        if ("1234".equals(code)) {
            Patient p = ptsrc.getpatbyid(id).orElse(null);
            if (p != null) {
                p.setVerified(true);
                ptsrc.updatepatient(p);
                return "Verified Successfully";
            }
        }
        return "Verification Failed";
    }
=======
>>>>>>> 63533052b631c87622f95758941e8b2995085ebb
    @PutMapping("/updatepatient")
    public String updatepatient(@RequestBody Patient pat){
        ptsrc.updatepatient(pat);
        return "Updated Successfully";
    }
<<<<<<< HEAD
    @DeleteMapping("/deleteall")
    public String deleteallpat(){
        ptsrc.deleteallpat();
        return "Deleted successfully";
    }
=======
>>>>>>> 63533052b631c87622f95758941e8b2995085ebb

    @DeleteMapping("/delete/{id}")
    public String deletepat(@PathVariable("id")int idd){
        ptsrc.deletepat(idd);
        return "deleted successfully";
    }
}
