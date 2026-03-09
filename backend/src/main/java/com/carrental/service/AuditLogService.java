package com.carrental.service;

import com.carrental.model.AuditLog;
import com.carrental.repository.AuditLogRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;

@Service
public class AuditLogService {

    @Autowired
    private AuditLogRepository auditLogRepository;

    public void log(String tableName, Integer recordId, String action, String oldData, String newData,
            String changedBy, String severity) {
        AuditLog log = new AuditLog();
        log.setTableName(tableName);
        log.setRecordID(recordId);
        log.setAction(action);
        log.setOldData(oldData);
        log.setNewData(newData);
        log.setChangedBy(changedBy);
        log.setSeverity(severity);
        log.setChangedDate(LocalDateTime.now());
        auditLogRepository.save(log);
    }

    public void log(String tableName, Integer recordId, String action, String oldData, String newData,
            String changedBy) {
        log(tableName, recordId, action, oldData, newData, changedBy, "INFO");
    }
}
