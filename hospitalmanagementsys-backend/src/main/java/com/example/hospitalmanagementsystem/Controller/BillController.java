package com.example.hospitalmanagementsystem.Controller;

import com.example.hospitalmanagementsystem.Model.Billing;
import com.example.hospitalmanagementsystem.Service.BillService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@CrossOrigin(origins = "http://localhost:3000")

@RestController
@RequestMapping("/api/v1/billing")
public class BillController {

    @Autowired
    private BillService billsrc;

    @GetMapping("/allbilling")
    public List<Billing> getallbill(){
       return billsrc.getallbill();
    }

    @GetMapping("/allbill/{id}")
    public Billing getbillid(@PathVariable("id")int idd){
        return billsrc.getallbillid(idd).orElse(null);
    }

    @PostMapping("/createbill")
    public String createbill(@RequestBody Billing bill){
        billsrc.createbill(bill);
        return "Created successfully";
    }

    @PutMapping("/updatebill")
    public String updatebill(@RequestBody Billing bill){
        billsrc.updatebill(bill);
        return "Updated successfully";
    }

    @DeleteMapping("/removebill/{id}")
    public String deletebilling(@PathVariable("id") int idd){
        billsrc.deletebilling(idd);
        return "Created successfully";
    }

}
