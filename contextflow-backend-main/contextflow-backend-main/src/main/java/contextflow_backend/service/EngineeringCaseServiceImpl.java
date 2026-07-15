package contextflow_backend.service;

import contextflow_backend.entity.EngineeringCase;
import contextflow_backend.repository.EngineeringCaseRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class EngineeringCaseServiceImpl implements EngineeringCaseService {

    @Autowired
    private EngineeringCaseRepository engineeringCaseRepository;

    @Override
    public EngineeringCase createCase(EngineeringCase engineeringCase) {
        return engineeringCaseRepository.save(engineeringCase);
    }

    @Override
    public List<EngineeringCase> getAllCases() {
        return engineeringCaseRepository.findAll();
    }

    @Override
    public EngineeringCase getCaseById(Integer id) {
        return engineeringCaseRepository.findById(id).orElse(null);
    }

    @Override
    public EngineeringCase updateCase(Integer id, EngineeringCase engineeringCase) {
        EngineeringCase existing = engineeringCaseRepository.findById(id).orElseThrow(() -> new RuntimeException("Case not found"));
        existing.setTitle(engineeringCase.getTitle());
        existing.setDescription(engineeringCase.getDescription());
        existing.setStatus(engineeringCase.getStatus());
        existing.setPriority(engineeringCase.getPriority());
        existing.setProject(engineeringCase.getProject());
        existing.setUser(engineeringCase.getUser());
        return engineeringCaseRepository.save(existing);
    }

    @Override
    public EngineeringCase updateCaseStatus(Integer id, String status) {
        EngineeringCase existing = engineeringCaseRepository.findById(id).orElseThrow(() -> new RuntimeException("Case not found"));
        existing.setStatus(contextflow_backend.entity.CaseStatus.valueOf(status));
        return engineeringCaseRepository.save(existing);
    }
}