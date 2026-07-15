package contextflow_backend.controller;

import contextflow_backend.entity.*;
import contextflow_backend.dto.*;
import contextflow_backend.service.*;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/api/organizations")
public class OrganizationController {

    private final OrganizationService organizationService;

    public OrganizationController(OrganizationService organizationService) {
        this.organizationService = organizationService;
    }

    @GetMapping
    public ResponseEntity<List<OrganizationResponseDTO>> getAll() {
        return ResponseEntity.ok(organizationService.getAllOrganizations());
    }

    @GetMapping("/{id}")
    public ResponseEntity<OrganizationResponseDTO> getById(@PathVariable Integer id) {
        return ResponseEntity.ok(organizationService.getOrganizationById(id));
    }

    @PostMapping
    public ResponseEntity<OrganizationResponseDTO> create(@RequestBody Organization entity) {
        return ResponseEntity.ok(organizationService.createOrganization(entity));
    }

    @PutMapping("/{id}")
    public ResponseEntity<OrganizationResponseDTO> update(@PathVariable Integer id, @RequestBody Organization entity) {
        return ResponseEntity.ok(organizationService.updateOrganization(id, entity));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> delete(@PathVariable Integer id) {
        organizationService.deleteOrganization(id);
        return ResponseEntity.ok().build();
    }
}
