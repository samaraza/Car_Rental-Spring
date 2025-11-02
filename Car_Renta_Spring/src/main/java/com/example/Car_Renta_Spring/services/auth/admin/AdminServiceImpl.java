package com.example.Car_Renta_Spring.services.auth.admin;

import com.example.Car_Renta_Spring.dto.BookACarDto;
import com.example.Car_Renta_Spring.dto.CarDto;
import com.example.Car_Renta_Spring.dto.CarDtoListDto;
import com.example.Car_Renta_Spring.dto.SearchCarDto;
import com.example.Car_Renta_Spring.entity.BookCar;
import com.example.Car_Renta_Spring.entity.Car;
import com.example.Car_Renta_Spring.enums.BookCarStatus;
import com.example.Car_Renta_Spring.repository.BookACarRepository;
import com.example.Car_Renta_Spring.repository.CarRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Example;
import org.springframework.data.domain.ExampleMatcher;
import org.springframework.stereotype.Service;

import java.io.IOException;
import java.text.SimpleDateFormat;
import java.util.Date;
import java.util.List;
import java.util.Objects;
import java.util.Optional;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class AdminServiceImpl implements AdminService{

    private final CarRepository carRepository;
    private final BookACarRepository bookACarRepository;

    @Override
    public boolean postCar(CarDto carDto) throws IOException {

        try {
            System.out.println("🔄 Processing car in service...");

            // 🔹 التحقق من البيانات
            if (carDto.getImage() == null || carDto.getImage().isEmpty()) {
                System.out.println("❌ No image provided");
                return false;
            }

            System.out.println("📸 Image details - Size: " + carDto.getImage().getSize() +
                    ", Name: " + carDto.getImage().getOriginalFilename());

            Car car = new Car();
            car.setName(carDto.getName());
            car.setBrand(carDto.getBrand());
            car.setColor(carDto.getColor());
            car.setPrice(carDto.getPrice());
            car.setType(carDto.getType());
            car.setDescription(carDto.getDescription());
            car.setTransmission(carDto.getTransmission());

            // 🔹 معالجة السنة
            if (carDto.getYear() != null && !carDto.getYear().isEmpty()) {
                try {
                    SimpleDateFormat dateFormat = new SimpleDateFormat("yyyy-MM-dd'T'HH:mm:ss.SSS'Z'");
                    Date parsedDate = dateFormat.parse(carDto.getYear());
                    car.setYear(parsedDate);
                    System.out.println("📅 Year parsed: " + parsedDate);
                } catch (Exception e) {
                    System.out.println("⚠️ Using current date as fallback");
                    car.setYear(new Date());
                }
            } else {
                car.setYear(new Date());
            }

            // 🔹 حفظ الصورة
            byte[] imageBytes = carDto.getImage().getBytes();
            car.setImage(imageBytes);
            System.out.println("✅ Image converted to bytes: " + imageBytes.length + " bytes");

            // 🔹 حفظ في قاعدة البيانات
            Car savedCar = carRepository.save(car);
            System.out.println("🎉 Car saved successfully with ID: " + savedCar.getId());

            return true;

        } catch (Exception exception) {
            System.err.println("❌ Error saving car: " + exception.getMessage());
            exception.printStackTrace();
            return false;
        }
    }

    @Override
    public List<CarDto> getAllCars() {
        return carRepository.findAll().stream().map(Car::getCarDto).collect(Collectors.toList());
    }

    @Override
    public void deletaCar(Long id) {
        carRepository.deleteById(id);
    }

    @Override
    public CarDto getCarById(Long id) {
        Optional<Car> optionalCar = carRepository.findById(id);
        return optionalCar.map(Car::getCarDto).orElse(null);

    }

    @Override
    public boolean updateCar(Long carId, CarDto carDto) throws IOException {
        Optional<Car> optionalCar = carRepository.findById(carId);
        if (optionalCar.isPresent()){
            Car existingCar = optionalCar.get();
            if (carDto.getImage() != null)
                existingCar.setImage(carDto.getImage().getBytes());
            existingCar.setPrice(carDto.getPrice());

            if (carDto.getYear() != null && !carDto.getYear().isEmpty()) {
                try {
                    SimpleDateFormat dateFormat = new SimpleDateFormat("yyyy-MM-dd'T'HH:mm:ss.SSS'Z'");
                    Date parsedDate = dateFormat.parse(carDto.getYear());
                    existingCar.setYear(parsedDate);
                    System.out.println("📅 Year updated: " + parsedDate);
                } catch (Exception e) {
                    System.out.println("⚠️ Error parsing year, using existing year");
                    // يمكنك الاحتفاظ بالقيمة الحالية أو استخدام تاريخ افتراضي
                }
            }
            //existingCar.setYear(carDto.getYear());
            existingCar.setType(carDto.getType());
            existingCar.setDescription(carDto.getDescription());
            existingCar.setTransmission(carDto.getTransmission());
            existingCar.setColor(carDto.getColor());
            existingCar.setName(carDto.getName());
            existingCar.setBrand(carDto.getBrand());
            carRepository.save(existingCar);
            return true;
        }else {
            return false;

        }
    }

    @Override
    public List<BookACarDto> getBookings() {
        return bookACarRepository.findAll().stream().map(BookCar::getBookACarDto).collect(Collectors.toList());
    }

    @Override
    public boolean changeBookingStatus(Long bookingId, String status) {
        Optional<BookCar> optionalBookCar = bookACarRepository.findById(bookingId);
        if(optionalBookCar.isPresent()){
            BookCar existingBookCar = optionalBookCar.get();
            if (Objects.equals(status, "Approve"))
                existingBookCar.setBookCarStatus(BookCarStatus.APPROVED);
            else
                existingBookCar.setBookCarStatus(BookCarStatus.REJECTED);
            bookACarRepository.save(existingBookCar);
            return true;
        }
        return false;
    }

    @Override
    public CarDtoListDto searchCar(SearchCarDto searchCarDto) {
        Car car = new Car();
        car.setBrand(searchCarDto.getBrand());
        car.setType(searchCarDto.getType());
        car.setTransmission(searchCarDto.getTransmission());
        car.setColor(searchCarDto.getColor());
        ExampleMatcher exampleMatcher =
                ExampleMatcher.matchingAll()
                        .withMatcher("brand",ExampleMatcher.GenericPropertyMatchers.contains().ignoreCase())
                        .withMatcher("type",ExampleMatcher.GenericPropertyMatchers.contains().ignoreCase())
                        .withMatcher("transmission",ExampleMatcher.GenericPropertyMatchers.contains().ignoreCase())
                        .withMatcher("color",ExampleMatcher.GenericPropertyMatchers.contains().ignoreCase());
        Example<Car> carExample = Example.of(car,exampleMatcher);
        List<Car> carList = carRepository.findAll(carExample);
        CarDtoListDto carDtoListDto = new CarDtoListDto();
        carDtoListDto.setCarDtoList(carList.stream().map(Car::getCarDto).collect(Collectors.toList()));

        return carDtoListDto;
    }

    //try {
            //Car car = new Car();
            //car.setName(carDto.getName());
            //car.setBrand(carDto.getBrand());
            //car.setColor(carDto.getColor());
            //car.setPrice(carDto.getPrice());

            //if (carDto.getYear() != null) {
                //SimpleDateFormat dateFormat = new SimpleDateFormat("yyyy-MM-dd'T'HH:mm:ss.SSS'Z'");
                //car.setYear(dateFormat.parse(String.valueOf(carDto.getYear())));
           // }
            //car.setType(carDto.getType());
            //car.setDescription(carDto.getDescription());
            //car.setTransmission(carDto.getTransmission());
            //car.setImage(carDto.getImage().getBytes());
            //carRepository.save(car);
            //return true;
        //}catch (Exception exception){
            //exception.printStackTrace();
            //return false;
        //}

    }

