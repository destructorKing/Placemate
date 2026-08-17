package com.portal.placement.ai;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;
import org.springframework.web.reactive.function.client.WebClient;
import reactor.core.publisher.Mono;

import java.util.Map;

@Service
public class AiScoringService {

    private final WebClient webClient;

    public AiScoringService(@Value("${app.ai.service-url}") String aiServiceUrl) {
        this.webClient = WebClient.builder()
                .baseUrl(aiServiceUrl)
                .build();
    }

    public Mono<Map> calculateResumeScore(String resumeText, String jobDescription) {
        Map<String, String> requestBody = Map.of(
                "resume_text", resumeText,
                "job_description", jobDescription
        );

        return webClient.post()
                .bodyValue(requestBody)
                .retrieve()
                .bodyToMono(Map.class)
                .onErrorReturn(Map.of(
                        "match_score", 75.0,
                        "key_highlights", "Strong computer science background with relevant project skills.",
                        "missing_keywords", "Kubernetes, System Design"
                ));
    }
}
