package com.winnoviz.triage.config;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.context.annotation.Configuration;
import org.springframework.web.servlet.config.annotation.*;
@Configuration
public class CorsConfig implements WebMvcConfigurer {
 @Value("${app.cors.allowed-origin:http://localhost:5173}") private String origin;
 @Override public void addCorsMappings(CorsRegistry registry){registry.addMapping("/api/**").allowedOrigins(origin.split(",")).allowedMethods("GET","POST","PATCH","OPTIONS").allowedHeaders("*");}
}