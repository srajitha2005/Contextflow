package contextflow_backend.service;

import contextflow_backend.entity.EngineeringCase;

import java.util.List;

public interface SearchService {

    List<EngineeringCase> searchByTitle(String title);

    List<EngineeringCase> searchByStatus(String status);

    List<EngineeringCase> searchByPriority(String priority);

}