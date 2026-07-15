package contextflow_backend.service;

import contextflow_backend.entity.TimelineEvent;
import contextflow_backend.repository.TimelineEventRepository;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class TimelineEventServiceImpl implements TimelineEventService {

    private final TimelineEventRepository repository;

    public TimelineEventServiceImpl(TimelineEventRepository repository) {
        this.repository = repository;
    }

    @Override
    public List<TimelineEvent> getTimeline(Integer caseId) {
        return repository.findByEngineeringCase_CaseIdOrderByCreatedAtDesc(caseId);
    }
}