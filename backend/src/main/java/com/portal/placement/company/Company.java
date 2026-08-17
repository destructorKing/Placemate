package com.portal.placement.company;

import com.portal.placement.auth.User;
import com.portal.placement.common.BaseEntity;
import jakarta.persistence.*;
import lombok.*;

@Entity
@Table(name = "companies")
@Getter
@Setter
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class Company extends BaseEntity {

    @OneToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "user_id", nullable = false, unique = true)
    private User user;

    @Column(name = "company_name", nullable = false, length = 200)
    private String companyName;

    @Column(length = 255)
    private String website;

    @Column(name = "hr_contact_name", length = 150)
    private String hrContactName;

    @Column(name = "hr_contact_email", length = 255)
    private String hrContactEmail;

    @Column(name = "hr_contact_phone", length = 50)
    private String hrContactPhone;

    @Column(length = 100)
    private String industry;

    @Column(columnDefinition = "TEXT")
    private String description;
}
