package contextflow_backend.service;

import contextflow_backend.dto.AnalyticsResponseDTO;
import contextflow_backend.entity.CaseStatus;
import contextflow_backend.repository.*;
import org.springframework.stereotype.Service;

import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.stream.Collectors;

@Service
public class AnalyticsService {

    private final OrganizationRepository orgRepo;
    private final TeamRepository teamRepo;
    private final UserRepository userRepo;
    private final ProjectRepository projRepo;
    private final EngineeringCaseRepository caseRepo;

    public AnalyticsService(OrganizationRepository orgRepo, TeamRepository teamRepo, UserRepository userRepo, ProjectRepository projRepo, EngineeringCaseRepository caseRepo) {
        this.orgRepo = orgRepo;
        this.teamRepo = teamRepo;
        this.userRepo = userRepo;
        this.projRepo = projRepo;
        this.caseRepo = caseRepo;
    }

    public AnalyticsResponseDTO getAnalytics() {
        AnalyticsResponseDTO dto = new AnalyticsResponseDTO();
        
        dto.setTotalOrganizations(orgRepo.count());
        dto.setTotalTeams(teamRepo.count());
        dto.setTotalUsers(userRepo.count());
        dto.setTotalProjects(projRepo.count());
        dto.setTotalCases(caseRepo.count());
        
        dto.setOpenCases(caseRepo.countByStatus(CaseStatus.OPEN));
        dto.setInProgressCases(caseRepo.countByStatus(CaseStatus.IN_PROGRESS));
        dto.setResolvedCases(caseRepo.countByStatus(CaseStatus.RESOLVED));
        dto.setClosedCases(caseRepo.countByStatus(CaseStatus.CLOSED));
        
        Map<String, Long> statusMap = new HashMap<>();
        caseRepo.countCasesByStatus().forEach(obj -> statusMap.put(obj[0].toString(), (Long) obj[1]));
        dto.setCasesByStatus(statusMap);
        
        Map<String, Long> priorityMap = new HashMap<>();
        caseRepo.countCasesByPriority().forEach(obj -> priorityMap.put(obj[0].toString(), (Long) obj[1]));
        dto.setCasesByPriority(priorityMap);
        
        Map<String, Long> monthMap = new HashMap<>();
        caseRepo.countCasesByMonth().forEach(obj -> {
            if(obj[0] != null) monthMap.put("Month " + obj[0].toString(), (Long) obj[1]);
        });
        dto.setCasesCreatedPerMonth(monthMap);
        
        List<Map<String, Object>> topTeams = caseRepo.findTopPerformingTeams().stream().limit(5).map(obj -> {
            Map<String, Object> m = new HashMap<>();
            m.put("name", obj[0] != null ? obj[0].toString() : "Unassigned");
            m.put("resolved", obj[1]);
            return m;
        }).collect(Collectors.toList());
        dto.setTopPerformingTeams(topTeams);
        
        List<Map<String, Object>> topEngineers = caseRepo.findMostActiveEngineers().stream().limit(5).map(obj -> {
            Map<String, Object> m = new HashMap<>();
            m.put("name", obj[0] != null ? obj[0].toString() : "Unassigned");
            m.put("resolved", obj[1]);
            return m;
        }).collect(Collectors.toList());
        dto.setMostActiveEngineers(topEngineers);

        return dto;
    }
}
