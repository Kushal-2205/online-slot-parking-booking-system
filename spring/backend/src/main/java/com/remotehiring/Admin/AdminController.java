package com.remotehiring.Admin;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RestController;

@RestController
@CrossOrigin(origins = "*")   // easiest
public class AdminController {

    @Autowired
    private AdminService service;

    @PostMapping("/admin")
    public boolean checkadmin(@RequestBody Admin admin) {
        return service.checkadmin(admin);
    }
}
