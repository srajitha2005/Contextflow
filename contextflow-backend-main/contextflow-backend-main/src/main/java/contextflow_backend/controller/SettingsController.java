package contextflow_backend.controller;
import contextflow_backend.dto.UserSettingsDTO;
import contextflow_backend.dto.WorkspaceSettingsDTO;
import contextflow_backend.service.SettingsService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/settings")
public class SettingsController {
    private final SettingsService settingsService;
    public SettingsController(SettingsService settingsService) {
        this.settingsService = settingsService;
    }

    @GetMapping("/user/{id}")
    public ResponseEntity<UserSettingsDTO> getUserSettings(@PathVariable Integer id) {
        return ResponseEntity.ok(settingsService.getUserSettings(id));
    }

    @PutMapping("/user/{id}")
    public ResponseEntity<UserSettingsDTO> updateUserSettings(@PathVariable Integer id, @RequestBody UserSettingsDTO settings) {
        return ResponseEntity.ok(settingsService.updateUserSettings(id, settings));
    }

    @GetMapping("/workspace/{id}")
    public ResponseEntity<WorkspaceSettingsDTO> getWorkspaceSettings(@PathVariable Integer id) {
        return ResponseEntity.ok(settingsService.getWorkspaceSettings(id));
    }

    @PutMapping("/workspace/{id}")
    public ResponseEntity<WorkspaceSettingsDTO> updateWorkspaceSettings(@PathVariable Integer id, @RequestBody WorkspaceSettingsDTO settings) {
        return ResponseEntity.ok(settingsService.updateWorkspaceSettings(id, settings));
    }
}
