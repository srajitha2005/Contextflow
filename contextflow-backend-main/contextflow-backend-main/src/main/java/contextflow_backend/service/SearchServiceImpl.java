package contextflow_backend.service;

import contextflow_backend.entity.CaseStatus;
import contextflow_backend.entity.EngineeringCase;
import contextflow_backend.entity.Priority;
import contextflow_backend.repository.EngineeringCaseRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class SearchServiceImpl implements SearchService {

    @Autowired
    private EngineeringCaseRepository repository;

    @Override
    public List<EngineeringCase> searchByTitle(String title) {
        return repository.findByTitleContainingIgnoreCase(title);
    }

    @Override
    public List<EngineeringCase> searchByStatus(String status) {
        return repository.findByStatus(CaseStatus.valueOf(status.toUpperCase()));
    }

    @Override
    public List<EngineeringCase> searchByPriority(String priority) {
        return repository.findByPriority(Priority.valueOf(priority.toUpperCase()));
    }
}