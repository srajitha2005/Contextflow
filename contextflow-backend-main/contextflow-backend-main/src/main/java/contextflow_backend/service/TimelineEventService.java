package contextflow_backend.service;

import contextflow_backend.entity.TimelineEvent;

import java.util.List;

public interface TimelineEventService {

    List<TimelineEvent> getTimeline(Integer caseId);

}