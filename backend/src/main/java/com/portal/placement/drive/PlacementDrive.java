package com.portal.placement.drive;

import com.portal.placement.common.BaseEntity;
import com.portal.placement.company.Company;
import jakarta.persistence.*;
import lombok.*;

import java.math.BigDecimal;
import java.time.LocalDateTime;

@Entity
@Table(name = "placement_drives")
@Getter
@Setter
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class PlacementDrive extends BaseEntity {

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "company_id", nullable = false)
    private Company company;

    @Column(name = "job_title", nullable = false, length = 200)
    private String jobTitle;

    @Column(name = "job_description", nullable = false, columnDefinition = "TEXT")
    private String jobDescription;

    @Column(name = "ctc_lpa", nullable = false, precision = 10, scale = 2)
    private BigDecimal ctcLpa;

    @Column(nullable = false, length = 200)
    private String location;

    @Builder.Default
    @Column(name = "min_cgpa", nullable = false, precision = 4, scale = 2)
    private BigDecimal minCgpa = BigDecimal.ZERO;

    @Builder.Default
    @Column(name = "max_backlogs", nullable = false)
    private Integer maxBacklogs = 0;

    @Column(name = "allowed_departments", nullable = false, length = 500)
    private String allowedDepartments; // e.g. "Computer Science, Information Technology, Electronics"

    @Column(nullable = false)
    private LocalDateTime deadline;

    @Enumerated(EnumType.STRING)
    @Column(nullable = false)
    private DriveStatus status;
}
