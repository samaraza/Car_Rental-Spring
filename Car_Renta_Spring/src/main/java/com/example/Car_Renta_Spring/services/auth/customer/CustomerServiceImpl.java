package com.example.Car_Renta_Spring.services.auth.customer;

import com.example.Car_Renta_Spring.dto.BookACarDto;
import com.example.Car_Renta_Spring.dto.CarDto;
import com.example.Car_Renta_Spring.dto.CarDtoListDto;
import com.example.Car_Renta_Spring.dto.SearchCarDto;
import com.example.Car_Renta_Spring.entity.BookCar;
import com.example.Car_Renta_Spring.entity.Car;
import com.example.Car_Renta_Spring.enums.BookCarStatus;
import com.example.Car_Renta_Spring.repository.BookACarRepository;
import com.example.Car_Renta_Spring.repository.CarRepository;
import com.example.Car_Renta_Spring.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import com.example.Car_Renta_Spring.entity.User;
import org.springframework.data.domain.Example;
import org.springframework.data.domain.ExampleMatcher;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;
import java.util.concurrent.TimeUnit;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class CustomerServiceImpl implements CustomerService{

    private final CarRepository carRepository;
    private final UserRepository userRepository;

    private final BookACarRepository bookACarRepository;

    @Override
    public List<CarDto> getAllCars() {
        return carRepository.findAll().stream().map(Car::getCarDto).collect(Collectors.toList());
    }

    @Override
    public boolean bookACar(BookACarDto bookACarDto) {

        // 🔥 أضف تحقق من null للأتواريخ
        if (bookACarDto.getFromDate() == null || bookACarDto.getToDate() == null) {
            System.err.println("❌ Error: From date or To date is null");
            System.err.println("From Date: " + bookACarDto.getFromDate());
            System.err.println("To Date: " + bookACarDto.getToDate());
            return false;
        }


        Optional<Car> optionalCar = carRepository.findById(bookACarDto.getCarId());
        Optional<User> optionalUser= userRepository.findById(bookACarDto.getUserId());
        if (optionalCar.isPresent() && optionalUser.isPresent()){
            Car existingCar = optionalCar.get();
            BookCar bookCar = new BookCar();
            bookCar.setUser(optionalUser.get());
            bookCar.setCar(existingCar);
            bookCar.setBookCarStatus(BookCarStatus.PENDING);

            bookCar.setFromDate(bookACarDto.getFromDate());
            bookCar.setToDate(bookACarDto.getToDate());

            long diffInMilliSeconds = bookACarDto.getToDate().getTime() - bookACarDto.getFromDate().getTime();
            long days = TimeUnit.MILLISECONDS.toDays(diffInMilliSeconds);
            bookCar.setDays(days);
            bookCar.setPrice(existingCar.getPrice() * days);

            // 🔥 طباعة للتحقق
            System.out.println("✅ Booking created:");
            System.out.println("   From: " + bookCar.getFromDate());
            System.out.println("   To: " + bookCar.getToDate());
            System.out.println("   Days: " + bookCar.getDays());

            bookACarRepository.save(bookCar);
            return true;
        }
        return false;
    }
    @Override
    public CarDto getCarById(long carId) {
        Optional<Car> optionalCar = carRepository.findById(carId);

            return optionalCar.map(Car::getCarDto).orElse(null);

    }

    @Override
    public List<BookACarDto> getBookingsByUserId(Long userId) {
        return bookACarRepository.findAllByUserId(userId)
                .stream()
                .map(BookCar::getBookACarDto)
                .collect(Collectors
                        .toList());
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
}
