package contextflow_backend.service;

import contextflow_backend.entity.Project;
import contextflow_backend.repository.ProjectRepository;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class ProjectServiceImpl implements ProjectService {

    private final ProjectRepository projectRepository;

    public ProjectServiceImpl(ProjectRepository projectRepository) {
        this.projectRepository = projectRepository;
    }

    @Override
    public List<Project> getAllProjects() {
        return projectRepository.findAll();
    }

    @Override
    public Project getProjectById(Integer id) {
        return projectRepository.findById(id).orElse(null);
    }

    @Override
    public Project createProject(Project project) {
        return projectRepository.save(project);
    }

    @Override
    public Project updateProject(Integer id, Project project) {

        Project existing = projectRepository.findById(id).orElse(null);

        if (existing != null) {

            existing.setName(project.getName());
            existing.setDescription(project.getDescription());
            existing.setOrganization(project.getOrganization());

            return projectRepository.save(existing);
        }

        return null;
    }

    @Override
    public void deleteProject(Integer id) {
        projectRepository.deleteById(id);
    }
}