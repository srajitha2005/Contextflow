package contextflow_backend.controller;
import contextflow_backend.dto.DashboardDTO;
import contextflow_backend.service.DashboardService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/dashboard")
public class DashboardController {
    private final DashboardService service;
    public DashboardController(DashboardService service) { this.service = service; }

    @GetMapping
    public ResponseEntity<DashboardDTO> getDashboardDetails() {
        return ResponseEntity.ok(service.getDashboardDetails());
    }
}
