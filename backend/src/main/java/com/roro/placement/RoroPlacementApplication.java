package com.roro.placement;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.scheduling.annotation.EnableAsync;

@SpringBootApplication
@EnableAsync
public class RoroPlacementApplication {
    public static void main(String[] args) {
        SpringApplication.run(RoroPlacementApplication.class, args);
    }
}
