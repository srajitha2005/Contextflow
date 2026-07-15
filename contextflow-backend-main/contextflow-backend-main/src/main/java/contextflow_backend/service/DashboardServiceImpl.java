package contextflow_backend.service;

import contextflow_backend.dto.DashboardDTO;
import contextflow_backend.entity.CaseStatus;
import contextflow_backend.entity.Priority;
import contextflow_backend.repository.EngineeringCaseRepository;
import contextflow_backend.repository.OrganizationRepository;
import contextflow_backend.repository.ProjectRepository;
import contextflow_backend.repository.TeamRepository;
import contextflow_backend.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

@Service
public class DashboardServiceImpl implements DashboardService {

    @Autowired
    private OrganizationRepository organizationRepository;

    @Autowired
    private TeamRepository teamRepository;

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private ProjectRepository projectRepository;

    @Autowired
    private EngineeringCaseRepository engineeringCaseRepository;

    @Override
    public DashboardDTO getDashboardDetails() {

        DashboardDTO dashboard = new DashboardDTO();

        dashboard.setTotalOrganizations(
                organizationRepository.count());

        dashboard.setTotalTeams(
                teamRepository.count());

        dashboard.setTotalUsers(
                userRepository.count());

        dashboard.setTotalProjects(
                projectRepository.count());

        dashboard.setTotalCases(
                engineeringCaseRepository.count());

        dashboard.setOpenCases(
                engineeringCaseRepository.countByStatus(CaseStatus.OPEN));

        dashboard.setClosedCases(
                engineeringCaseRepository.countByStatus(CaseStatus.CLOSED));

        dashboard.setHighPriorityCases(
                engineeringCaseRepository.countByPriority(Priority.HIGH));

        return dashboard;
    }
}
