package contextflow_backend.repository;

import contextflow_backend.entity.CaseStatus;
import contextflow_backend.entity.EngineeringCase;
import contextflow_backend.entity.Priority;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface EngineeringCaseRepository extends JpaRepository<EngineeringCase,Integer> {

    long countByStatus(CaseStatus status);

    long countByPriority(Priority priority);

    List<EngineeringCase> findByTitleContainingIgnoreCase(String title);

    List<EngineeringCase> findByStatus(CaseStatus status);

    List<EngineeringCase> findByPriority(Priority priority);

    @org.springframework.data.jpa.repository.Query("SELECT COUNT(e) FROM EngineeringCase e WHERE e.user.team.teamId = :teamId")
    long countByTeamId(@org.springframework.data.repository.query.Param("teamId") Integer teamId);

    @org.springframework.data.jpa.repository.Query("SELECT COUNT(e) FROM EngineeringCase e WHERE e.user.team.teamId = :teamId AND e.status = 'RESOLVED'")
    long countResolvedByTeamId(@org.springframework.data.repository.query.Param("teamId") Integer teamId);

    @org.springframework.data.jpa.repository.Query("SELECT e.status, COUNT(e) FROM EngineeringCase e GROUP BY e.status")
    List<Object[]> countCasesByStatus();

    @org.springframework.data.jpa.repository.Query("SELECT e.priority, COUNT(e) FROM EngineeringCase e GROUP BY e.priority")
    List<Object[]> countCasesByPriority();

    @org.springframework.data.jpa.repository.Query("SELECT FUNCTION('MONTH', e.createdAt), COUNT(e) FROM EngineeringCase e GROUP BY FUNCTION('MONTH', e.createdAt)")
    List<Object[]> countCasesByMonth();

    @org.springframework.data.jpa.repository.Query("SELECT e.user.team.name, COUNT(e) FROM EngineeringCase e WHERE e.status = 'RESOLVED' GROUP BY e.user.team.name ORDER BY COUNT(e) DESC")
    List<Object[]> findTopPerformingTeams();

    @org.springframework.data.jpa.repository.Query("SELECT e.user.name, COUNT(e) FROM EngineeringCase e WHERE e.status = 'RESOLVED' GROUP BY e.user.name ORDER BY COUNT(e) DESC")
    List<Object[]> findMostActiveEngineers();
}