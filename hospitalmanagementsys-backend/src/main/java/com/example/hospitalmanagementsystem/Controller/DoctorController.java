package com.example.hospitalmanagementsystem.Controller;


import com.example.hospitalmanagementsystem.Model.Doctor;
import com.example.hospitalmanagementsystem.Service.DoctorService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;
@CrossOrigin(origins = "http://localhost:3000")

@RestController
@RequestMapping("/api/v1/doctor")
public class DoctorController {

    @Autowired
    private DoctorService drsrc;

    @GetMapping("/alldoctors")
    public List<Doctor> getalldr(){
        return drsrc.getalldr();
    }

    @GetMapping("/getdoctor/{id}")
    public Doctor getdrbyid(@PathVariable ("id") int idd){
        return drsrc.getdrbyid(idd).orElse(null);
    }

    @PostMapping("/createdr")
    public String createdoct(@RequestBody Doctor doc){
        drsrc.createdoct(doc);
        return "Created Successfully";
    }

    @PutMapping("/updatedr")
    public String updatedoct(@RequestBody Doctor doc){
        drsrc.updatedoct(doc);
        return "Updated Successfully";
    }

<<<<<<< HEAD
    @DeleteMapping("/deletealldoc")
    public String deletedoc(){
        drsrc.deletedoc();
        return "Deleted all doctors Successfully";
    }

    @DeleteMapping("/erasedoc/{id}")
    public String removedoc(@PathVariable("id") int idd){
        drsrc.removedoc(idd);
        return "deleted doctor Successfully";
=======
    @DeleteMapping("/erasedoc/{id}")
    public String removedoc(@PathVariable("id") int idd){
        drsrc.removedoc(idd);
        return "deleted Successfully";
>>>>>>> 63533052b631c87622f95758941e8b2995085ebb
    }
}
