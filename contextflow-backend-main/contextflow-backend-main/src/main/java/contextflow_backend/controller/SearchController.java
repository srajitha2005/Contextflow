package contextflow_backend.controller;
import contextflow_backend.service.SearchService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/api/cases/search")
public class SearchController {
    private final SearchService searchService;
    public SearchController(SearchService searchService) {
        this.searchService = searchService;
    }
    @GetMapping("/title")
    public ResponseEntity<List<?>> searchByTitle(@RequestParam String title) {
        return ResponseEntity.ok(searchService.searchByTitle(title));
    }
    @GetMapping("/status")
    public ResponseEntity<List<?>> searchByStatus(@RequestParam String status) {
        return ResponseEntity.ok(searchService.searchByStatus(status));
    }
    @GetMapping("/priority")
    public ResponseEntity<List<?>> searchByPriority(@RequestParam String priority) {
        return ResponseEntity.ok(searchService.searchByPriority(priority));
    }
}
