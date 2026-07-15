package contextflow_backend.service;

import contextflow_backend.entity.Comment;

import java.util.List;

public interface CommentService {

    Comment createComment(Comment comment);

    List<Comment> getAllComments();

    Comment getCommentById(Integer id);

    List<Comment> getCommentsByCaseId(Integer caseId);

}
