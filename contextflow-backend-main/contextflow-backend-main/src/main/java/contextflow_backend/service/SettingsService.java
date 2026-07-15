package contextflow_backend.service;

import contextflow_backend.dto.UserSettingsDTO;
import contextflow_backend.dto.WorkspaceSettingsDTO;
import contextflow_backend.entity.Organization;
import contextflow_backend.entity.User;
import contextflow_backend.entity.UserSettings;
import contextflow_backend.entity.WorkspaceSettings;
import contextflow_backend.repository.OrganizationRepository;
import contextflow_backend.repository.UserRepository;
import contextflow_backend.repository.UserSettingsRepository;
import contextflow_backend.repository.WorkspaceSettingsRepository;
import org.springframework.stereotype.Service;

@Service
public class SettingsService {

    private final UserSettingsRepository userSettingsRepo;
    private final WorkspaceSettingsRepository workspaceSettingsRepo;
    private final UserRepository userRepo;
    private final OrganizationRepository orgRepo;

    public SettingsService(UserSettingsRepository userSettingsRepo, WorkspaceSettingsRepository workspaceSettingsRepo, UserRepository userRepo, OrganizationRepository orgRepo) {
        this.userSettingsRepo = userSettingsRepo;
        this.workspaceSettingsRepo = workspaceSettingsRepo;
        this.userRepo = userRepo;
        this.orgRepo = orgRepo;
    }

    public UserSettingsDTO getUserSettings(Integer userId) {
        UserSettings settings = userSettingsRepo.findByUserUserId(userId).orElseGet(() -> {
            UserSettings defaultSettings = new UserSettings();
            User u = userRepo.findById(userId).orElseThrow();
            defaultSettings.setUser(u);
            return userSettingsRepo.save(defaultSettings);
        });

        UserSettingsDTO dto = new UserSettingsDTO();
        dto.setTheme(settings.getTheme());
        dto.setLanguage(settings.getLanguage());
        dto.setTimezone(settings.getTimezone());
        dto.setEmailNotifications(settings.getEmailNotifications());
        dto.setBrowserNotifications(settings.getBrowserNotifications());
        dto.setCaseNotifications(settings.getCaseNotifications());
        dto.setTwoFactorEnabled(settings.getTwoFactorEnabled());
        return dto;
    }

    public UserSettingsDTO updateUserSettings(Integer userId, UserSettingsDTO dto) {
        UserSettings settings = userSettingsRepo.findByUserUserId(userId).orElseGet(() -> {
            UserSettings s = new UserSettings();
            s.setUser(userRepo.findById(userId).orElseThrow());
            return s;
        });

        settings.setTheme(dto.getTheme());
        settings.setLanguage(dto.getLanguage());
        settings.setTimezone(dto.getTimezone());
        settings.setEmailNotifications(dto.getEmailNotifications());
        settings.setBrowserNotifications(dto.getBrowserNotifications());
        settings.setCaseNotifications(dto.getCaseNotifications());
        settings.setTwoFactorEnabled(dto.getTwoFactorEnabled());
        
        userSettingsRepo.save(settings);
        return dto;
    }

    public WorkspaceSettingsDTO getWorkspaceSettings(Integer orgId) {
        WorkspaceSettings settings = workspaceSettingsRepo.findByOrganizationOrganizationId(orgId).orElseGet(() -> {
            WorkspaceSettings defaultSettings = new WorkspaceSettings();
            Organization o = orgRepo.findById(orgId).orElseThrow();
            defaultSettings.setOrganization(o);
            return workspaceSettingsRepo.save(defaultSettings);
        });

        WorkspaceSettingsDTO dto = new WorkspaceSettingsDTO();
        dto.setAllowPublicProjects(settings.getAllowPublicProjects());
        dto.setRequireSso(settings.getRequireSso());
        return dto;
    }

    public WorkspaceSettingsDTO updateWorkspaceSettings(Integer orgId, WorkspaceSettingsDTO dto) {
        WorkspaceSettings settings = workspaceSettingsRepo.findByOrganizationOrganizationId(orgId).orElseGet(() -> {
            WorkspaceSettings s = new WorkspaceSettings();
            s.setOrganization(orgRepo.findById(orgId).orElseThrow());
            return s;
        });

        settings.setAllowPublicProjects(dto.getAllowPublicProjects());
        settings.setRequireSso(dto.getRequireSso());
        
        workspaceSettingsRepo.save(settings);
        return dto;
    }
}
