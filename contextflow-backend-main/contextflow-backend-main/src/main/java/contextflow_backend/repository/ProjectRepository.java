package contextflow_backend.repository;

import contextflow_backend.entity.Project;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface ProjectRepository extends JpaRepository<Project, Integer> {
    long countByOrganizationOrganizationId(Integer organizationId);
    long countByTeamTeamId(Integer teamId);
}
