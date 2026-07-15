package contextflow_backend.service;

import contextflow_backend.entity.Team;

import contextflow_backend.dto.TeamResponseDTO;

import java.util.List;

public interface TeamService {

    List<TeamResponseDTO> getAllTeams();

    TeamResponseDTO getTeamById(Integer id);

    TeamResponseDTO createTeam(Team team);

    TeamResponseDTO updateTeam(Integer id, Team team);

    void deleteTeam(Integer id);
}
