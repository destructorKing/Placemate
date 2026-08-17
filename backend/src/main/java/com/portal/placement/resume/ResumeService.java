package com.portal.placement.resume;

import com.amazonaws.services.s3.AmazonS3;
import com.amazonaws.services.s3.model.ObjectMetadata;
import com.amazonaws.services.s3.model.PutObjectRequest;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;

import java.io.IOException;
import java.util.UUID;

@Service
public class ResumeService {

    private final AmazonS3 amazonS3;

    @Value("${app.aws.s3.bucket-name}")
    private String bucketName;

    public ResumeService(AmazonS3 amazonS3) {
        this.amazonS3 = amazonS3;
    }

    public String uploadResume(MultipartFile file, String userId) throws IOException {
        String fileName = "resumes/" + userId + "_" + UUID.randomUUID() + "_" + file.getOriginalFilename();
        
        ObjectMetadata metadata = new ObjectMetadata();
        metadata.setContentType(file.getContentType());
        metadata.setContentLength(file.getSize());

        amazonS3.putObject(new PutObjectRequest(bucketName, fileName, file.getInputStream(), metadata));

        return amazonS3.getUrl(bucketName, fileName).toString();
    }
}
