package contextflow_backend.service;

import contextflow_backend.dto.OrganizationResponseDTO;
import contextflow_backend.entity.Organization;
import contextflow_backend.repository.OrganizationRepository;
import contextflow_backend.repository.ProjectRepository;
import contextflow_backend.repository.UserRepository;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.stream.Collectors;

@Service
public class OrganizationServiceImpl implements OrganizationService {

    private final OrganizationRepository organizationRepository;
    private final ProjectRepository projectRepository;
    private final UserRepository userRepository;

    public OrganizationServiceImpl(OrganizationRepository organizationRepository,
                                   ProjectRepository projectRepository,
                                   UserRepository userRepository) {
        this.organizationRepository = organizationRepository;
        this.projectRepository = projectRepository;
        this.userRepository = userRepository;
    }

    private OrganizationResponseDTO mapToDTO(Organization organization) {
        OrganizationResponseDTO dto = new OrganizationResponseDTO();
        dto.setOrganizationId(organization.getOrganizationId());
        dto.setName(organization.getName());
        dto.setDescription(organization.getDescription());
        dto.setCreatedAt(organization.getCreatedAt());
        
        long projects = projectRepository.countByOrganizationOrganizationId(organization.getOrganizationId());
        long members = userRepository.countByTeamOrganizationOrganizationId(organization.getOrganizationId());
        
        dto.setProjectCount(projects);
        dto.setMemberCount(members);
        return dto;
    }

    @Override
    public List<OrganizationResponseDTO> getAllOrganizations() {
        return organizationRepository.findAll().stream()
                .map(this::mapToDTO)
                .collect(Collectors.toList());
    }

    @Override
    public OrganizationResponseDTO getOrganizationById(Integer id) {
        return organizationRepository.findById(id).map(this::mapToDTO).orElse(null);
    }

    @Override
    public OrganizationResponseDTO createOrganization(Organization organization) {
        Organization saved = organizationRepository.save(organization);
        return mapToDTO(saved);
    }

    @Override
    public OrganizationResponseDTO updateOrganization(Integer id, Organization organization) {
        Organization existing = organizationRepository.findById(id).orElse(null);
        if (existing == null) return null;
        
        existing.setName(organization.getName());
        existing.setDescription(organization.getDescription());
        
        Organization saved = organizationRepository.save(existing);
        return mapToDTO(saved);
    }

    @Override
    public void deleteOrganization(Integer id) {
        organizationRepository.deleteById(id);
    }
}