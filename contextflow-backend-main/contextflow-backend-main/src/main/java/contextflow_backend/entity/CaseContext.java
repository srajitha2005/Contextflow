package contextflow_backend.entity;

import jakarta.persistence.*;
import lombok.Getter;
import lombok.Setter;

import java.sql.Timestamp;

@Entity
@Table(name = "case_context")
@Getter
@Setter
public class CaseContext {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name = "context_id")
    private Integer contextId;

    @OneToOne
    @JoinColumn(name = "case_id")
    private EngineeringCase engineeringCase;

    @Column(name = "problem_statement", columnDefinition = "TEXT")
    private String problemStatement;

    @Column(columnDefinition = "TEXT")
    private String symptoms;

    @Column(columnDefinition = "TEXT")
    private String investigation;

    @Column(name = "failed_attempts", columnDefinition = "TEXT")
    private String failedAttempts;

    @Column(name = "root_cause", columnDefinition = "TEXT")
    private String rootCause;

    @Column(columnDefinition = "TEXT")
    private String resolution;

    @Column(name = "lessons_learned", columnDefinition = "TEXT")
    private String lessonsLearned;

    @Column(name = "known_risks", columnDefinition = "TEXT")
    private String knownRisks;

    @Column(name = "pending_work", columnDefinition = "TEXT")
    private String pendingWork;

    @Column(name = "created_at", insertable = false, updatable = false)
    private Timestamp createdAt;

    @Column(name = "updated_at", insertable = false, updatable = false)
    private Timestamp updatedAt;
}
