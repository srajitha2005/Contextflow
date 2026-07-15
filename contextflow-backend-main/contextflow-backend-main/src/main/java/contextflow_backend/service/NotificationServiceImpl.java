package contextflow_backend.service;

import contextflow_backend.entity.Notification;
import contextflow_backend.repository.NotificationRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class NotificationServiceImpl implements NotificationService {

    @Autowired
    private NotificationRepository repository;

    @Override
    public Notification createNotification(Notification notification) {
        return repository.save(notification);
    }

    @Override
    public List<Notification> getAllNotifications() {
        return repository.findAll();
    }

    @Override
    public Notification getNotificationById(Integer id) {
        return repository.findById(id).orElseThrow(
                () -> new RuntimeException("Notification not found with id " + id)
        );
    }

    @Override
    public Notification updateNotification(Integer id, Notification notification) {

        Notification existing = getNotificationById(id);

        existing.setTitle(notification.getTitle());
        existing.setMessage(notification.getMessage());
        existing.setIsRead(notification.getIsRead());
        existing.setUser(notification.getUser());

        return repository.save(existing);
    }

    @Override
    public void deleteNotification(Integer id) {

        Notification notification = getNotificationById(id);

        repository.delete(notification);
    }
}
