const fs = require('fs');
const path = require('path');

const serviceDir = 'D:/Contextflow-AI/contextflow-backend-main/contextflow-backend-main/src/main/java/contextflow_backend/service';
const controllerDir = 'D:/Contextflow-AI/contextflow-backend-main/contextflow-backend-main/src/main/java/contextflow_backend/controller';

const standardControllers = {
    'Organization': { path: '/api/organizations', paramName: 'organization' },
    'Team': { path: '/api/teams', paramName: 'team' },
    'Project': { path: '/api/projects', paramName: 'project' },
    'User': { path: '/api/users', paramName: 'user' },
    'EngineeringCase': { path: '/api/cases', paramName: 'engineeringCase' },
    'Comment': { path: '/api/comments', paramName: 'comment' },
    'Notification': { path: '/api/notifications', paramName: 'notification' },
    'TimelineEvent': { path: '/api/timeline-events', paramName: 'timelineEvent' },
};

Object.keys(standardControllers).forEach(name => {
    const { path: route, paramName } = standardControllers[name];
    const serviceName = name.charAt(0).toLowerCase() + name.slice(1) + 'Service';
    
    // read service interface
    const serviceFile = fs.readFileSync(path.join(serviceDir, `${name}Service.java`), 'utf8');
    
    const getListMatch = serviceFile.match(/List<([^>]+)>\s+(getAll\w+)\(/);
    const getByIdMatch = serviceFile.match(/(\w+)\s+(get\w+ById)\(Integer\s+\w+\)/);
    const createMatch = serviceFile.match(/(\w+)\s+(create\w+)\(\w+\s+\w+\)/);
    const updateMatch = serviceFile.match(/(\w+)\s+(update\w+)\(Integer\s+\w+,\s*\w+\s+\w+\)/);
    const deleteMatch = serviceFile.match(/void\s+(delete\w+)\(Integer/);
    
    const listDto = getListMatch ? getListMatch[1] : name;
    const dto = getByIdMatch ? getByIdMatch[1] : name;
    const createDto = createMatch ? createMatch[1] : name;
    
    const getAllMethod = getListMatch ? getListMatch[2] : 'getAll';
    const getByIdMethod = getByIdMatch ? getByIdMatch[2] : 'getById';
    const createMethod = createMatch ? createMatch[2] : 'create';
    const updateMethod = updateMatch ? updateMatch[2] : 'update';
    const deleteMethod = deleteMatch ? deleteMatch[1] : 'delete';

    const content = `package contextflow_backend.controller;

import contextflow_backend.entity.*;
import contextflow_backend.dto.*;
import contextflow_backend.service.*;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("${route}")
public class ${name}Controller {

    private final ${name}Service ${serviceName};

    public ${name}Controller(${name}Service ${serviceName}) {
        this.${serviceName} = ${serviceName};
    }

    @GetMapping
    public ResponseEntity<List<${listDto}>> getAll() {
        return ResponseEntity.ok(${serviceName}.${getAllMethod}());
    }

    @GetMapping("/{id}")
    public ResponseEntity<${dto}> getById(@PathVariable Integer id) {
        return ResponseEntity.ok(${serviceName}.${getByIdMethod}(id));
    }

    @PostMapping
    public ResponseEntity<${createDto}> create(@RequestBody ${name} entity) {
        return ResponseEntity.ok(${serviceName}.${createMethod}(entity));
    }

    @PutMapping("/{id}")
    public ResponseEntity<${createDto}> update(@PathVariable Integer id, @RequestBody ${name} entity) {
        return ResponseEntity.ok(${serviceName}.${updateMethod}(id, entity));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> delete(@PathVariable Integer id) {
        ${serviceName}.${deleteMethod}(id);
        return ResponseEntity.ok().build();
    }
}
`;
    fs.writeFileSync(path.join(controllerDir, `${name}Controller.java`), content);
});

// SettingsController
fs.writeFileSync(path.join(controllerDir, 'SettingsController.java'), `package contextflow_backend.controller;
import contextflow_backend.dto.UserSettingsDTO;
import contextflow_backend.dto.WorkspaceSettingsDTO;
import contextflow_backend.entity.UserSettings;
import contextflow_backend.entity.WorkspaceSettings;
import contextflow_backend.service.SettingsService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/settings")
public class SettingsController {
    private final SettingsService settingsService;
    public SettingsController(SettingsService settingsService) {
        this.settingsService = settingsService;
    }

    @GetMapping("/user/{id}")
    public ResponseEntity<UserSettingsDTO> getUserSettings(@PathVariable Integer id) {
        return ResponseEntity.ok(settingsService.getUserSettings(id));
    }

    @PutMapping("/user/{id}")
    public ResponseEntity<UserSettingsDTO> updateUserSettings(@PathVariable Integer id, @RequestBody UserSettings settings) {
        return ResponseEntity.ok(settingsService.updateUserSettings(id, settings));
    }

    @GetMapping("/workspace/{id}")
    public ResponseEntity<WorkspaceSettingsDTO> getWorkspaceSettings(@PathVariable Integer id) {
        return ResponseEntity.ok(settingsService.getWorkspaceSettings(id));
    }

    @PutMapping("/workspace/{id}")
    public ResponseEntity<WorkspaceSettingsDTO> updateWorkspaceSettings(@PathVariable Integer id, @RequestBody WorkspaceSettings settings) {
        return ResponseEntity.ok(settingsService.updateWorkspaceSettings(id, settings));
    }
}
`);
