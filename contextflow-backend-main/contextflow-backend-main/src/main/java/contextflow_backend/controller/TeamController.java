package contextflow_backend.controller;

import contextflow_backend.entity.*;
import contextflow_backend.dto.*;
import contextflow_backend.service.*;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/api/teams")
public class TeamController {

    private final TeamService teamService;

    public TeamController(TeamService teamService) {
        this.teamService = teamService;
    }

    @GetMapping
    public ResponseEntity<List<TeamResponseDTO>> getAll() {
        return ResponseEntity.ok(teamService.getAllTeams());
    }

    @GetMapping("/{id}")
    public ResponseEntity<TeamResponseDTO> getById(@PathVariable Integer id) {
        return ResponseEntity.ok(teamService.getTeamById(id));
    }

    @PostMapping
    public ResponseEntity<TeamResponseDTO> create(@RequestBody Team entity) {
        return ResponseEntity.ok(teamService.createTeam(entity));
    }

    @PutMapping("/{id}")
    public ResponseEntity<TeamResponseDTO> update(@PathVariable Integer id, @RequestBody Team entity) {
        return ResponseEntity.ok(teamService.updateTeam(id, entity));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> delete(@PathVariable Integer id) {
        teamService.deleteTeam(id);
        return ResponseEntity.ok().build();
    }
}
