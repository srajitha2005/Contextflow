package contextflow_backend.service;

import contextflow_backend.entity.EngineeringCase;

import java.util.List;

public interface EngineeringCaseService {

    EngineeringCase createCase(EngineeringCase engineeringCase);

    List<EngineeringCase> getAllCases();

    EngineeringCase getCaseById(Integer id);

    EngineeringCase updateCase(Integer id, EngineeringCase engineeringCase);
    
    EngineeringCase updateCaseStatus(Integer id, String status);
}
