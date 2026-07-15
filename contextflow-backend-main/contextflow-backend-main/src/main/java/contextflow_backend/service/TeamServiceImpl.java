package contextflow_backend.service;

import contextflow_backend.dto.TeamResponseDTO;
import contextflow_backend.entity.Team;
import contextflow_backend.repository.EngineeringCaseRepository;
import contextflow_backend.repository.ProjectRepository;
import contextflow_backend.repository.TeamRepository;
import contextflow_backend.repository.UserRepository;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.stream.Collectors;

@Service
public class TeamServiceImpl implements TeamService {

    private final TeamRepository teamRepository;
    private final UserRepository userRepository;
    private final ProjectRepository projectRepository;
    private final EngineeringCaseRepository caseRepository;

    public TeamServiceImpl(TeamRepository teamRepository,
                           UserRepository userRepository,
                           ProjectRepository projectRepository,
                           EngineeringCaseRepository caseRepository) {
        this.teamRepository = teamRepository;
        this.userRepository = userRepository;
        this.projectRepository = projectRepository;
        this.caseRepository = caseRepository;
    }

    private TeamResponseDTO mapToDTO(Team team) {
        TeamResponseDTO dto = new TeamResponseDTO();
        dto.setTeamId(team.getTeamId());
        dto.setName(team.getName());
        dto.setCreatedAt(team.getCreatedAt());
        
        if (team.getOrganization() != null) {
            dto.setOrganizationId(team.getOrganization().getOrganizationId());
            dto.setOrganizationName(team.getOrganization().getName());
        }

        long members = userRepository.countByTeamTeamId(team.getTeamId());
        long projects = projectRepository.countByTeamTeamId(team.getTeamId());
        
        long totalCases = caseRepository.countByTeamId(team.getTeamId());
        long resolvedCases = caseRepository.countResolvedByTeamId(team.getTeamId());
        
        double velocity = 0.0;
        if (totalCases > 0) {
            velocity = ((double) resolvedCases / totalCases) * 100.0;
        }
        
        dto.setMemberCount(members);
        dto.setProjectCount(projects);
        dto.setVelocity(velocity);
        
        return dto;
    }

    @Override
    public List<TeamResponseDTO> getAllTeams() {
        return teamRepository.findAll().stream()
                .map(this::mapToDTO)
                .collect(Collectors.toList());
    }

    @Override
    public TeamResponseDTO getTeamById(Integer id) {
        return teamRepository.findById(id).map(this::mapToDTO).orElse(null);
    }

    @Override
    public TeamResponseDTO createTeam(Team team) {
        Team saved = teamRepository.save(team);
        return mapToDTO(saved);
    }

    @Override
    public TeamResponseDTO updateTeam(Integer id, Team team) {
        Team existing = teamRepository.findById(id).orElse(null);
        if (existing == null) return null;
        
        existing.setName(team.getName());
        existing.setOrganization(team.getOrganization());
        
        Team saved = teamRepository.save(existing);
        return mapToDTO(saved);
    }

    @Override
    public void deleteTeam(Integer id) {
        teamRepository.deleteById(id);
    }
}
