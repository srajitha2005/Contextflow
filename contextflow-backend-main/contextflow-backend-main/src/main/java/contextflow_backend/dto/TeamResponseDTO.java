package contextflow_backend.dto;

import lombok.Data;
import java.sql.Timestamp;

@Data
public class TeamResponseDTO {
    private Integer teamId;
    private String name;
    private Integer organizationId;
    private String organizationName;
    private Long memberCount;
    private Long projectCount;
    private Double velocity;
    private Timestamp createdAt;
}
