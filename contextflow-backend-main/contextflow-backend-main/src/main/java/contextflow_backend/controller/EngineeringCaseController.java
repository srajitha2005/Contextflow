package contextflow_backend.controller;
import contextflow_backend.entity.EngineeringCase;
import contextflow_backend.service.EngineeringCaseService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/api/cases")
public class EngineeringCaseController {
    private final EngineeringCaseService service;
    public EngineeringCaseController(EngineeringCaseService service) { this.service = service; }
    
    @GetMapping
    public ResponseEntity<List<EngineeringCase>> getAllCases() {
        return ResponseEntity.ok(service.getAllCases());
    }

    @GetMapping("/{id}")
    public ResponseEntity<EngineeringCase> getCaseById(@PathVariable Integer id) {
        return ResponseEntity.ok(service.getCaseById(id));
    }

    @PostMapping
    public ResponseEntity<EngineeringCase> createCase(@RequestBody EngineeringCase c) {
        return ResponseEntity.ok(service.createCase(c));
    }

    @PutMapping("/{id}")
    public ResponseEntity<EngineeringCase> updateCase(@PathVariable Integer id, @RequestBody EngineeringCase c) {
        return ResponseEntity.ok(service.updateCase(id, c));
    }

    @PatchMapping("/{id}/status")
    public ResponseEntity<EngineeringCase> updateCaseStatus(@PathVariable Integer id, @RequestBody java.util.Map<String, String> payload) {
        String status = payload.get("status");
        return ResponseEntity.ok(service.updateCaseStatus(id, status));
    }
}
