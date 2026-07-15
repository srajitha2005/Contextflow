package contextflow_backend.config;

import io.swagger.v3.oas.models.OpenAPI;
import io.swagger.v3.oas.models.info.Info;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;

@Configuration
public class SwaggerConfig {

    @Bean
    public OpenAPI contextFlowAPI() {

        return new OpenAPI()
                .info(
                        new Info()
                                .title("ContextFlow API")
                                .description("Engineering Project Management System")
                                .version("1.0")
                );
    }

}
