package com.portal.placement.interview;

import com.portal.placement.application.Application;
import com.portal.placement.common.BaseEntity;
import jakarta.persistence.*;
import lombok.*;

import java.time.LocalDateTime;

@Entity
@Table(name = "interview_rounds")
@Getter
@Setter
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class InterviewRound extends BaseEntity {

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "application_id", nullable = false)
    private Application application;

    @Column(name = "round_number", nullable = false)
    private Integer roundNumber;

    @Column(name = "round_type", nullable = false, length = 100)
    private String roundType; // e.g., 'Online Assessment', 'Technical Interview 1', 'HR Round'

    @Column(name = "scheduled_time", nullable = false)
    private LocalDateTime scheduledTime;

    @Column(name = "venue_or_link", nullable = false, length = 255)
    private String venueOrLink;

    @Column(columnDefinition = "TEXT")
    private String feedback;

    @Column(name = "round_status", nullable = false)
    private String roundStatus; // 'SCHEDULED', 'PASSED', 'FAILED', 'CANCELLED'
}
