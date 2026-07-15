package contextflow_backend.dto;

import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
public class DashboardDTO {

    private long totalOrganizations;

    private long totalTeams;

    private long totalUsers;

    private long totalProjects;

    private long totalCases;

    private long openCases;

    private long closedCases;

    private long highPriorityCases;

}
