package com.example.hospitalmanagementsystem.Service;

import com.example.hospitalmanagementsystem.Model.Appointment;
import com.example.hospitalmanagementsystem.Repository.AppointmentRepo;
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
public class AppointmentService {

    @Autowired
    private AppointmentRepo aptrepo;

    public List<Appointment> getallappointment() {
        return aptrepo.findAll();

    }

    public Optional<Appointment> getappointmentbyID(int idd) {

        return aptrepo.findById(idd);
    }

    public void createAppointment(Appointment apt) {
        aptrepo.save(apt);
    }

    public void updateappointment(Appointment apt) {
        aptrepo.save(apt);
    }

    public void deleteapt(int idd) {
        aptrepo.deleteById(idd);
    }
<<<<<<< HEAD

    public void deleteapp() {
        aptrepo.deleteAll();
    }
=======
>>>>>>> 63533052b631c87622f95758941e8b2995085ebb
}
