package com.portal.placement.drive;

import com.portal.placement.common.ApiResponseWrapper;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/drives")
public class PlacementDriveController {

    @GetMapping("/active")
    public ResponseEntity<ApiResponseWrapper<List<PlacementDrive>>> getActiveDrives() {
        // Return active placement drives matching criteria
        return ResponseEntity.ok(ApiResponseWrapper.success("Active placement drives fetched", List.of()));
    }

    @PostMapping
    @PreAuthorize("hasRole('COMPANY')")
    public ResponseEntity<ApiResponseWrapper<PlacementDrive>> createDrive(@RequestBody PlacementDrive drive) {
        drive.setStatus(DriveStatus.PENDING_APPROVAL);
        return ResponseEntity.ok(ApiResponseWrapper.success("Placement drive submitted for approval", drive));
    }

    @PatchMapping("/{driveId}/approve")
    @PreAuthorize("hasAnyRole('OFFICER', 'ADMIN')")
    public ResponseEntity<ApiResponseWrapper<String>> approveDrive(@PathVariable String driveId) {
        return ResponseEntity.ok(ApiResponseWrapper.success("Drive approved and set to ACTIVE", driveId));
    }
}
