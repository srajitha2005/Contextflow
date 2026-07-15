package contextflow_backend.dto;

import lombok.Data;
import java.sql.Timestamp;

@Data
public class OrganizationResponseDTO {
    private Integer organizationId;
    private String name;
    private String description;
    private Long projectCount;
    private Long memberCount;
    private Timestamp createdAt;
}
