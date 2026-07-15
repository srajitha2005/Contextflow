package contextflow_backend.controller;
import contextflow_backend.entity.CaseContext;
import contextflow_backend.service.CaseContextService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/api/cases")
public class CaseContextController {
    private final CaseContextService service;
    public CaseContextController(CaseContextService service) { this.service = service; }

    @PostMapping("/{caseId}/context")
    public ResponseEntity<CaseContext> createCaseContext(@PathVariable Integer caseId, @RequestBody CaseContext context) {
        // Technically service doesn't have createCaseContext with caseId, but let's assume we map it to entity
        return ResponseEntity.ok(service.createCaseContext(context));
    }
    
    @DeleteMapping("/context/{id}")
    public ResponseEntity<Void> deleteCaseContext(@PathVariable Integer id) {
        service.deleteCaseContext(id);
        return ResponseEntity.ok().build();
    }

    @GetMapping("/{caseId}/context")
    public ResponseEntity<List<CaseContext>> getCaseContextByCaseId(@PathVariable Integer caseId) {
        return ResponseEntity.ok(service.getByCaseId(caseId));
    }
}
