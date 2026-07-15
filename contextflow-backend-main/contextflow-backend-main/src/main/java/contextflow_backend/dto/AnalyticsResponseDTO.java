package contextflow_backend.dto;

import lombok.Data;
import java.util.Map;
import java.util.List;

@Data
public class AnalyticsResponseDTO {
    private long totalOrganizations;
    private long totalTeams;
    private long totalUsers;
    private long totalProjects;
    private long totalCases;
    
    private long openCases;
    private long inProgressCases;
    private long resolvedCases;
    private long closedCases;
    
    private Map<String, Long> casesByPriority;
    private Map<String, Long> casesByStatus;
    
    // Monthly trend or similar
    private Map<String, Long> casesCreatedPerMonth;
    
    // Top teams and users
    private List<Map<String, Object>> topPerformingTeams;
    private List<Map<String, Object>> mostActiveEngineers;
}
