package com.portal.placement.drive;

import com.portal.placement.student.StudentProfile;
import org.springframework.data.jpa.domain.Specification;

import java.math.BigDecimal;
import java.time.LocalDateTime;

public class DriveSpecification {

    /**
     * Filters placement drives that a specific student is eligible for:
     * 1. Student CGPA >= Drive minCgpa
     * 2. Student activeBacklogs <= Drive maxBacklogs
     * 3. Drive deadline is in the future
     * 4. Drive status is ACTIVE
     */
    public static Specification<PlacementDrive> isEligibleForStudent(StudentProfile student) {
        return (root, query, criteriaBuilder) -> {
            BigDecimal studentCgpa = student.getCgpa() != null ? student.getCgpa() : BigDecimal.ZERO;
            Integer studentBacklogs = student.getActiveBacklogs() != null ? student.getActiveBacklogs() : 0;
            String department = student.getDepartment();

            return criteriaBuilder.and(
                    criteriaBuilder.equal(root.get("status"), DriveStatus.ACTIVE),
                    criteriaBuilder.greaterThan(root.get("deadline"), LocalDateTime.now()),
                    criteriaBuilder.lessThanOrEqualTo(root.get("minCgpa"), studentCgpa),
                    criteriaBuilder.greaterThanOrEqualTo(root.get("maxBacklogs"), studentBacklogs),
                    criteriaBuilder.like(root.get("allowedDepartments"), "%" + department + "%")
            );
        };
    }

    public static Specification<PlacementDrive> hasStatus(DriveStatus status) {
        return (root, query, criteriaBuilder) ->
                status == null ? criteriaBuilder.conjunction() : criteriaBuilder.equal(root.get("status"), status);
    }
}
