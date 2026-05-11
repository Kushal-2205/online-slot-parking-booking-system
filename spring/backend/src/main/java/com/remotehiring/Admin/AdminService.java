package com.remotehiring.Admin;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

@Service
public class AdminService {

    @Autowired
    private AdminRepository repo;

    public boolean checkadmin(Admin admin) {

        // Use email (primary key)
        if (repo.existsById(admin.getEmail())) {

            Admin currentadmin = repo.findById(admin.getEmail()).get();

            return currentadmin.getPassword().equals(admin.getPassword());
        }

        return false;
    }
}
