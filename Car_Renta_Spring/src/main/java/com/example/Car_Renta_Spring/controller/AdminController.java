package com.example.Car_Renta_Spring.controller;

import com.example.Car_Renta_Spring.dto.BookACarDto;
import com.example.Car_Renta_Spring.dto.CarDto;
import com.example.Car_Renta_Spring.dto.SearchCarDto;
import com.example.Car_Renta_Spring.services.auth.admin.AdminService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

import java.io.IOException;
import java.util.List;

import static org.springframework.data.jpa.domain.AbstractPersistable_.id;

@RestController
@RequestMapping("/api/admin")
@RequiredArgsConstructor
@CrossOrigin(origins = "http://localhost:4200")
public class AdminController {

    private final AdminService adminService;
    @PostMapping(value ="/car", consumes = "multipart/form-data")

    public ResponseEntity<?> postCar(
            @RequestParam("brand") String brand,
            @RequestParam("name") String name,
            @RequestParam("type") String type,
            @RequestParam("color") String color,
            @RequestParam("transmission") String transmission,
            @RequestParam("description") String description,
            @RequestParam("price") Long price,
            @RequestParam("year") String year,
            @RequestParam("image") MultipartFile image) throws IOException {

        try {
            System.out.println("🚗 Received car data:");
            System.out.println("Brand: " + brand);
            System.out.println("Name: " + name);
            System.out.println("Type: " + type);
            System.out.println("Color: " + color);
            System.out.println("Transmission: " + transmission);
            System.out.println("Description: " + description);
            System.out.println("Price: " + price);
            System.out.println("Year: " + year);
            System.out.println("Image size: " + image.getSize() + " bytes");
            System.out.println("Image name: " + image.getOriginalFilename());

            // 🔹 إنشاء CarDto يدوياً
            CarDto carDto = new CarDto();
            carDto.setBrand(brand);
            carDto.setName(name);
            carDto.setType(type);
            carDto.setColor(color);
            carDto.setTransmission(transmission);
            carDto.setDescription(description);
            carDto.setPrice(price);
            carDto.setYear(year);
            carDto.setImage(image);

            boolean success = adminService.postCar(carDto);
            if (success){
                return ResponseEntity.status(HttpStatus.CREATED).build();
            } else {
                return ResponseEntity.status(HttpStatus.BAD_REQUEST).build();
            }
        } catch (Exception e) {
            System.err.println("❌ Error in controller: " + e.getMessage());
            e.printStackTrace();
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).build();
        }

    }

    @GetMapping("/cars")
    public ResponseEntity<?> getAllCars(){
        return ResponseEntity.ok(adminService.getAllCars());
    }
    @DeleteMapping("/car/{id}")
    public ResponseEntity<Void> deleteCar(@PathVariable Long id){
        adminService.deletaCar(id);
        return ResponseEntity.ok(null);
    }
    @GetMapping("/car/{id}")
    public ResponseEntity<CarDto> getCarById(@PathVariable Long id){
        CarDto carDto = adminService.getCarById(id);
        return ResponseEntity.ok(carDto);
    }

    @PutMapping("/car/{carId}")
    public ResponseEntity<Void> updateCar(@PathVariable Long carId, @ModelAttribute CarDto carDto){
        try {
            boolean success =  adminService.updateCar(carId,carDto);
            if (success)return ResponseEntity.status(HttpStatus.OK).build();
            return ResponseEntity.status(HttpStatus.NOT_FOUND).build();

        }catch (Exception e){
            return ResponseEntity.status(HttpStatus.BAD_REQUEST).build();

        }
    }

    @GetMapping("/car/bookings")
    public ResponseEntity<List<BookACarDto>> getBookings(){
        return ResponseEntity.ok(adminService.getBookings());
    }

    @GetMapping("/car/booking/{bookingId}/{status}")
    public ResponseEntity<?> changeBookingStatus(@PathVariable Long bookingId, @PathVariable String status){
       boolean success =  adminService.changeBookingStatus(bookingId, status);
       if (success)return ResponseEntity.ok().build();
       return ResponseEntity.notFound().build();
    }

    @PostMapping("/car/search")
    public ResponseEntity<?> searchCar(@RequestBody SearchCarDto searchCarDto){
        return ResponseEntity.ok(adminService.searchCar(searchCarDto));
    }



    //public ResponseEntity<?> postCar(@ModelAttribute CarDto carDto) throws IOException {
        //boolean success = adminService.postCar(carDto);
        //if (success){
            //return ResponseEntity.status(HttpStatus.CREATED).build();
        //}else {
            //return ResponseEntity.status((HttpStatus.BAD_REQUEST)).build();
        //}


}
