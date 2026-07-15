package contextflow_backend.repository;

import contextflow_backend.entity.CaseContext;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface CaseContextRepository extends JpaRepository<CaseContext, Integer> {
    List<CaseContext> findByEngineeringCase_CaseId(Integer caseId);
}
