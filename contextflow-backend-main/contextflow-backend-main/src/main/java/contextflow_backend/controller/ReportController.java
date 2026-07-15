package contextflow_backend.controller;
import contextflow_backend.service.ReportService;
import org.springframework.http.HttpHeaders;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/reports")
public class ReportController {
    private final ReportService reportService;
    public ReportController(ReportService reportService) {
        this.reportService = reportService;
    }

    @GetMapping("/{type}/export")
    public ResponseEntity<String> export(@PathVariable String type) {
        String csv = "";
        switch(type) {
            case "cases": csv = reportService.exportCasesCsv(); break;
            case "users": csv = reportService.exportUsersCsv(); break;
            case "teams": csv = reportService.exportTeamsCsv(); break;
            case "projects": csv = reportService.exportProjectsCsv(); break;
            case "organizations": csv = reportService.exportOrganizationsCsv(); break;
        }
        
        HttpHeaders headers = new HttpHeaders();
        headers.set(HttpHeaders.CONTENT_DISPOSITION, "attachment; filename=" + type + ".csv");
        headers.setContentType(MediaType.TEXT_PLAIN);
        return ResponseEntity.ok()
                .headers(headers)
                .body(csv);
    }
}
