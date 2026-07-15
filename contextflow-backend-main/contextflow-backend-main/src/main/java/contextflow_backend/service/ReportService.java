package contextflow_backend.service;

import contextflow_backend.entity.*;
import contextflow_backend.repository.*;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class ReportService {

    private final EngineeringCaseRepository caseRepository;
    private final UserRepository userRepository;
    private final TeamRepository teamRepository;
    private final ProjectRepository projectRepository;
    private final OrganizationRepository orgRepository;

    public ReportService(EngineeringCaseRepository caseRepository, UserRepository userRepository, TeamRepository teamRepository, ProjectRepository projectRepository, OrganizationRepository orgRepository) {
        this.caseRepository = caseRepository;
        this.userRepository = userRepository;
        this.teamRepository = teamRepository;
        this.projectRepository = projectRepository;
        this.orgRepository = orgRepository;
    }

    public String exportCasesCsv() {
        List<EngineeringCase> cases = caseRepository.findAll();
        StringBuilder sb = new StringBuilder();
        sb.append("ID,Title,Status,Priority,Project,Assignee\n");
        for (EngineeringCase c : cases) {
            sb.append(c.getCaseId()).append(",")
              .append(escapeCsv(c.getTitle())).append(",")
              .append(c.getStatus()).append(",")
              .append(c.getPriority()).append(",")
              .append(c.getProject() != null ? escapeCsv(c.getProject().getName()) : "").append(",")
              .append(c.getUser() != null ? escapeCsv(c.getUser().getName()) : "").append("\n");
        }
        return sb.toString();
    }

    public String exportUsersCsv() {
        List<User> users = userRepository.findAll();
        StringBuilder sb = new StringBuilder();
        sb.append("ID,Name,Email,Role,Team\n");
        for (User u : users) {
            sb.append(u.getUserId()).append(",")
              .append(escapeCsv(u.getName())).append(",")
              .append(escapeCsv(u.getEmail())).append(",")
              .append(u.getRole()).append(",")
              .append(u.getTeam() != null ? escapeCsv(u.getTeam().getName()) : "").append("\n");
        }
        return sb.toString();
    }

    public String exportTeamsCsv() {
        List<Team> teams = teamRepository.findAll();
        StringBuilder sb = new StringBuilder();
        sb.append("ID,Name,Organization\n");
        for (Team t : teams) {
            sb.append(t.getTeamId()).append(",")
              .append(escapeCsv(t.getName())).append(",")
              .append(t.getOrganization() != null ? escapeCsv(t.getOrganization().getName()) : "").append("\n");
        }
        return sb.toString();
    }

    public String exportProjectsCsv() {
        List<Project> projects = projectRepository.findAll();
        StringBuilder sb = new StringBuilder();
        sb.append("ID,Name,Organization,Team\n");
        for (Project p : projects) {
            sb.append(p.getProjectId()).append(",")
              .append(escapeCsv(p.getName())).append(",")
              .append(p.getOrganization() != null ? escapeCsv(p.getOrganization().getName()) : "").append(",")
              .append(p.getTeam() != null ? escapeCsv(p.getTeam().getName()) : "").append("\n");
        }
        return sb.toString();
    }

    public String exportOrganizationsCsv() {
        List<Organization> orgs = orgRepository.findAll();
        StringBuilder sb = new StringBuilder();
        sb.append("ID,Name,Description\n");
        for (Organization o : orgs) {
            sb.append(o.getOrganizationId()).append(",")
              .append(escapeCsv(o.getName())).append(",")
              .append(escapeCsv(o.getDescription())).append("\n");
        }
        return sb.toString();
    }

    private String escapeCsv(String value) {
        if (value == null) return "";
        if (value.contains(",") || value.contains("\"") || value.contains("\n")) {
            return "\"" + value.replace("\"", "\"\"") + "\"";
        }
        return value;
    }
}
