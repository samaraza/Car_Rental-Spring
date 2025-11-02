package com.example.Car_Renta_Spring.dto;

import com.fasterxml.jackson.annotation.JsonFormat;
import lombok.Data;
import org.springframework.web.multipart.MultipartFile;

import java.util.Date;

@Data
public class CarDto {

    private Long id;
    private String brand;
    private String color;
    private String name;
    private String type;
    private String transmission;
    private String description ;
    private Long price;
    //@JsonFormat(shape = JsonFormat.Shape.STRING, pattern = "yyyy-MM-dd'T'HH:mm:ss.SSS'Z'")
    private String year;
    private MultipartFile image;

    private byte[] returnedImage;
}
