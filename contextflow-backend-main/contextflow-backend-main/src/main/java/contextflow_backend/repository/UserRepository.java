package contextflow_backend.repository;

import contextflow_backend.entity.User;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface UserRepository extends JpaRepository<User, Integer> {
    long countByTeamOrganizationOrganizationId(Integer organizationId);
    long countByTeamTeamId(Integer teamId);
}
