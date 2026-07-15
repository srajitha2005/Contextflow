package contextflow_backend.controller;
import contextflow_backend.entity.TimelineEvent;
import contextflow_backend.service.TimelineEventService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/api/timeline-events")
public class TimelineEventController {
    private final TimelineEventService service;
    public TimelineEventController(TimelineEventService service) { this.service = service; }
    
    @GetMapping("/case/{caseId}")
    public ResponseEntity<List<TimelineEvent>> getTimeline(@PathVariable Integer caseId) {
        return ResponseEntity.ok(service.getTimeline(caseId));
    }
}
