package contextflow_backend.dto;

import lombok.Data;

@Data
public class UserSettingsDTO {
    private String theme;
    private String language;
    private String timezone;
    private Boolean emailNotifications;
    private Boolean browserNotifications;
    private Boolean caseNotifications;
    private Boolean twoFactorEnabled;
}
