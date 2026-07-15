package contextflow_backend.service;

import contextflow_backend.entity.Notification;

import java.util.List;

public interface NotificationService {

    Notification createNotification(Notification notification);

    List<Notification> getAllNotifications();

    Notification getNotificationById(Integer id);

    Notification updateNotification(Integer id, Notification notification);

    void deleteNotification(Integer id);
}