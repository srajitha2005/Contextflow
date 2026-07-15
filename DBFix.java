import java.sql.Connection;
import java.sql.DriverManager;
import java.sql.Statement;

public class DBFix {
    public static void main(String[] args) {
        String url = "jdbc:mysql://localhost:3306/contextflow_db";
        String user = "root";
        String password = "raji#2005";
        
        try (Connection conn = DriverManager.getConnection(url, user, password);
             Statement stmt = conn.createStatement()) {
            
            System.out.println("Adding user_settings table...");
            try {
                stmt.execute("CREATE TABLE user_settings (" +
                    "id INT AUTO_INCREMENT PRIMARY KEY, " +
                    "user_id INT NOT NULL UNIQUE, " +
                    "theme VARCHAR(255) NOT NULL DEFAULT 'SYSTEM', " +
                    "language VARCHAR(255) NOT NULL DEFAULT 'en', " +
                    "timezone VARCHAR(255) NOT NULL DEFAULT 'UTC', " +
                    "email_notifications BOOLEAN NOT NULL DEFAULT TRUE, " +
                    "browser_notifications BOOLEAN NOT NULL DEFAULT TRUE, " +
                    "case_notifications BOOLEAN NOT NULL DEFAULT TRUE, " +
                    "two_factor_enabled BOOLEAN NOT NULL DEFAULT FALSE, " +
                    "updated_at TIMESTAMP, " +
                    "FOREIGN KEY (user_id) REFERENCES users(user_id)" +
                ")");
                System.out.println("user_settings created.");
            } catch (Exception e) {
                System.out.println("user_settings might already exist: " + e.getMessage());
            }

            System.out.println("Adding workspace_settings table...");
            try {
                stmt.execute("CREATE TABLE workspace_settings (" +
                    "id INT AUTO_INCREMENT PRIMARY KEY, " +
                    "organization_id INT NOT NULL UNIQUE, " +
                    "allow_public_projects BOOLEAN NOT NULL DEFAULT FALSE, " +
                    "require_sso BOOLEAN NOT NULL DEFAULT FALSE, " +
                    "updated_at TIMESTAMP, " +
                    "FOREIGN KEY (organization_id) REFERENCES organizations(organization_id)" +
                ")");
                System.out.println("workspace_settings created.");
            } catch (Exception e) {
                System.out.println("workspace_settings might already exist: " + e.getMessage());
            }
            
            System.out.println("Done.");
        } catch (Exception e) {
            e.printStackTrace();
        }
    }
}
