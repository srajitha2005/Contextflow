package contextflow_backend.repository;

import contextflow_backend.entity.WorkspaceSettings;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.Optional;

public interface WorkspaceSettingsRepository extends JpaRepository<WorkspaceSettings, Integer> {
    Optional<WorkspaceSettings> findByOrganizationOrganizationId(Integer organizationId);
}
