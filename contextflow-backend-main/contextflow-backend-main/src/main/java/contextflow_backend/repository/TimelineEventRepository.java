package contextflow_backend.repository;

import contextflow_backend.entity.TimelineEvent;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface TimelineEventRepository
        extends JpaRepository<TimelineEvent, Integer> {

    List<TimelineEvent> findByEngineeringCase_CaseIdOrderByCreatedAtDesc(Integer caseId);

}