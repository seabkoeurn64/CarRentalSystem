package com.carrental.model;

import jakarta.persistence.*;
import lombok.Data;
import java.time.LocalDateTime;

@Entity
@Table(name = "tbAuditLogs")
@Data
public class AuditLog {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Integer logID;

    @Column(nullable = false, length = 50)
    private String tableName;

    @Column(nullable = false)
    private Integer recordID;

    @Column(nullable = false, length = 10)
    private String action; // INSERT, UPDATE, DELETE

    @Column(columnDefinition = "NVARCHAR(MAX)")
    private String oldData;

    @Column(columnDefinition = "NVARCHAR(MAX)")
    private String newData;

    @Column(length = 50)
    private String changedBy;

    @Column(length = 10)
    private String severity = "INFO";

    @Column
    private LocalDateTime changedDate = LocalDateTime.now();
}
