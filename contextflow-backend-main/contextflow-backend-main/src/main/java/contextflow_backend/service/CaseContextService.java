package contextflow_backend.service;

import contextflow_backend.entity.CaseContext;

import java.util.List;

public interface CaseContextService {

    CaseContext createCaseContext(CaseContext caseContext);

    List<CaseContext> getAllCaseContexts();

    CaseContext getCaseContextById(Integer id);

    CaseContext updateCaseContext(Integer id, CaseContext caseContext);

    void deleteCaseContext(Integer id);

    List<CaseContext> getByCaseId(Integer caseId);
}
