package com.example.Car_Renta_Spring.services.auth.admin;

import com.example.Car_Renta_Spring.dto.BookACarDto;
import com.example.Car_Renta_Spring.dto.CarDto;
import com.example.Car_Renta_Spring.dto.CarDtoListDto;
import com.example.Car_Renta_Spring.dto.SearchCarDto;

import java.io.IOException;
import java.util.List;

public interface AdminService {

    boolean postCar(CarDto carDto) throws IOException;

    List<CarDto> getAllCars();

    void deletaCar(Long id);
     CarDto getCarById(Long id);
     boolean updateCar(Long carId, CarDto carDto) throws IOException;

     List<BookACarDto> getBookings();

     boolean changeBookingStatus(Long bookingId, String status);

    CarDtoListDto searchCar(SearchCarDto searchCarDto);


}