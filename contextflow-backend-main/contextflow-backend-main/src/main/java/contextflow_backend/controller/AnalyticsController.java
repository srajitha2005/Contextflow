package contextflow_backend.controller;
import contextflow_backend.dto.AnalyticsResponseDTO;
import contextflow_backend.service.AnalyticsService;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/analytics")
public class AnalyticsController {
    private final AnalyticsService analyticsService;
    public AnalyticsController(AnalyticsService analyticsService) {
        this.analyticsService = analyticsService;
    }
    @GetMapping
    public AnalyticsResponseDTO getAnalytics() {
        return analyticsService.getAnalytics();
    }
}
