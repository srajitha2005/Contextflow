package contextflow_backend.service.impl;

import contextflow_backend.entity.CaseContext;
import contextflow_backend.repository.CaseContextRepository;
import contextflow_backend.service.CaseContextService;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class CaseContextServiceImpl implements CaseContextService {

    private final CaseContextRepository repository;

    public CaseContextServiceImpl(CaseContextRepository repository) {
        this.repository = repository;
    }

    @Override
    public CaseContext createCaseContext(CaseContext caseContext) {
        return repository.save(caseContext);
    }

    @Override
    public List<CaseContext> getAllCaseContexts() {
        return repository.findAll();
    }

    @Override
    public CaseContext getCaseContextById(Integer id) {
        return repository.findById(id)
                .orElseThrow(() ->
                        new RuntimeException("Case Context not found with id: " + id));
    }

    @Override
    public CaseContext updateCaseContext(Integer id, CaseContext caseContext) {

        CaseContext existing = getCaseContextById(id);

        existing.setProblemStatement(caseContext.getProblemStatement());
        existing.setSymptoms(caseContext.getSymptoms());
        existing.setInvestigation(caseContext.getInvestigation());
        existing.setFailedAttempts(caseContext.getFailedAttempts());
        existing.setRootCause(caseContext.getRootCause());
        existing.setResolution(caseContext.getResolution());
        existing.setLessonsLearned(caseContext.getLessonsLearned());
        existing.setKnownRisks(caseContext.getKnownRisks());
        existing.setPendingWork(caseContext.getPendingWork());
        existing.setEngineeringCase(caseContext.getEngineeringCase());

        return repository.save(existing);
    }

    @Override
    public void deleteCaseContext(Integer id) {

        CaseContext existing = getCaseContextById(id);

        repository.delete(existing);
    }

    @Override
    public List<CaseContext> getByCaseId(Integer caseId) {
        return repository.findByEngineeringCase_CaseId(caseId);
    }
}
