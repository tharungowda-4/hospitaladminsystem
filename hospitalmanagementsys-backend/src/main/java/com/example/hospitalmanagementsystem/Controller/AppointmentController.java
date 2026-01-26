package com.example.hospitalmanagementsystem.Controller;


import com.example.hospitalmanagementsystem.Model.Appointment;
import com.example.hospitalmanagementsystem.Service.AppointmentService;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@CrossOrigin(origins = "http://localhost:3000")

@RestController
@RequestMapping("/api/v1/appointment")
@Data
@AllArgsConstructor
@NoArgsConstructor

public class AppointmentController {

    @Autowired
    private AppointmentService aptsrc;

    @GetMapping("/appointmentlist")
    public List<Appointment> getallappointment()
    {
        return aptsrc.getallappointment();
    }

    @GetMapping("/getdetails/{id}")
    public Appointment getappointmentbyID(@PathVariable("id")int idd)
    {
      return aptsrc.getappointmentbyID(idd).orElse(null);
    }

    @PostMapping("/createappointment")
    public String crateAppointment(@RequestBody Appointment apt){
        aptsrc.createAppointment(apt);
        return "Created Successfully";
    }

    @PutMapping("/updateappointment")
    public String updateappointment(@RequestBody Appointment apt){
        aptsrc.updateappointment(apt);
        return "Updated Successfully";
    }

    @DeleteMapping("/deleteall")
    public String deleteapp(){
        aptsrc.deleteapp();
        return "Deleted Successfully";
    }

    @DeleteMapping("/delete/{id}")
    public String deleteapt(@PathVariable("id")int idd) {
        aptsrc.deleteapt(idd);
        return "Deleted the appointment successfully";

    }
}
