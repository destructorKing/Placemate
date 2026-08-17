package com.portal.placement.analytics;

import com.portal.placement.common.ApiResponseWrapper;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/analytics")
public class AnalyticsController {

    @GetMapping("/dashboard")
    @PreAuthorize("hasAnyRole('OFFICER', 'ADMIN')")
    public ResponseEntity<ApiResponseWrapper<Map<String, Object>>> getPlacementAnalytics() {
        Map<String, Object> metrics = Map.of(
                "totalStudents", 480,
                "placedStudents", 394,
                "placementPercentage", 82.08,
                "highestCtcLpa", 44.5,
                "averageCtcLpa", 12.8,
                "activeDrivesCount", 18,
                "branchWisePlacement", List.of(
                        Map.of("branch", "Computer Science", "total", 120, "placed", 112, "percentage", 93.3),
                        Map.of("branch", "Information Tech", "total", 100, "placed", 91, "percentage", 91.0),
                        Map.of("branch", "Electronics", "total", 110, "placed", 86, "percentage", 78.1),
                        Map.of("branch", "Mechanical", "total", 85, "placed", 62, "percentage", 72.9),
                        Map.of("branch", "Civil", "total", 65, "placed", 43, "percentage", 66.1)
                ),
                "topRecruiters", List.of(
                        Map.of("company", "Google", "offers", 12, "maxCtc", 44.5),
                        Map.of("company", "Microsoft", "offers", 18, "maxCtc", 42.0),
                        Map.of("company", "Amazon", "offers", 24, "maxCtc", 38.0),
                        Map.of("company", "Deloitte", "offers", 35, "maxCtc", 11.5)
                )
        );

        return ResponseEntity.ok(ApiResponseWrapper.success("Placement metrics retrieved successfully", metrics));
    }
}
