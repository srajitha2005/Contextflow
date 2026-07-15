package contextflow_backend.service;

import contextflow_backend.entity.Organization;

import contextflow_backend.dto.OrganizationResponseDTO;

import java.util.List;

public interface OrganizationService {

    List<OrganizationResponseDTO> getAllOrganizations();

    OrganizationResponseDTO getOrganizationById(Integer id);

    OrganizationResponseDTO createOrganization(Organization organization);

    OrganizationResponseDTO updateOrganization(Integer id, Organization organization);

    void deleteOrganization(Integer id);
}
