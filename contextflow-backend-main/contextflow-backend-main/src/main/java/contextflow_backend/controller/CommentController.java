package contextflow_backend.controller;

import contextflow_backend.entity.Comment;
import contextflow_backend.service.CommentService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/api/comments")
public class CommentController {

    private final CommentService commentService;

    public CommentController(CommentService commentService) {
        this.commentService = commentService;
    }

    @GetMapping
    public ResponseEntity<List<Comment>> getAll() {
        return ResponseEntity.ok(commentService.getAllComments());
    }

    @GetMapping("/{id}")
    public ResponseEntity<Comment> getById(@PathVariable Integer id) {
        return ResponseEntity.ok(commentService.getCommentById(id));
    }

    @PostMapping
    public ResponseEntity<Comment> create(@RequestBody Comment entity) {
        return ResponseEntity.ok(commentService.createComment(entity));
    }
    
    @GetMapping("/case/{caseId}")
    public ResponseEntity<List<Comment>> getByCaseId(@PathVariable Integer caseId) {
        return ResponseEntity.ok(commentService.getCommentsByCaseId(caseId));
    }
}
