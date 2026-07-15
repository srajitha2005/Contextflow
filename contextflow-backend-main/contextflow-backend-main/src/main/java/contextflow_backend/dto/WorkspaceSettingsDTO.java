package contextflow_backend.dto;

import lombok.Data;

@Data
public class WorkspaceSettingsDTO {
    private Boolean allowPublicProjects;
    private Boolean requireSso;
}
