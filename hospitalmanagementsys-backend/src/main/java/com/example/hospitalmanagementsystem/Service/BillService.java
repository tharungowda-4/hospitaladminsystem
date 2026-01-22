package com.example.hospitalmanagementsystem.Service;


import com.example.hospitalmanagementsystem.Model.Billing;
import com.example.hospitalmanagementsystem.Repository.BillingRepo;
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
public class BillService {
    @Autowired
    private BillingRepo billrepo;


    public List<Billing> getallbill() {
        return billrepo.findAll();
    }

    public Optional<Billing> getallbillid(int idd) {
        return billrepo.findById(idd);
    }

    public void createbill(Billing bill) {
        billrepo.save(bill);
    }

    public void updatebill(Billing bill)
    {
        billrepo.save(bill);
    }

    public void deletebilling(int idd) {
        billrepo.deleteById(idd);
    }
}
