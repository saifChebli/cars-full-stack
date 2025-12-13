import Car from "../models/Car.js";




export const getAllCars = async (req, res) => {
  try {
    const cars = await Car.find().populate("category" , "name")
    res.status(200).json(cars);
  } catch (error) {
    res.status(500).json({ message: "Internal server error" });
  }
};

export const getSingleCar = async (req, res) => {
  const { carId } = req.params;
  try {
    const car = await Car.findById(carId).populate("category" , "name")

    if (!car) return res.status(404).json({ message: "Car not found" });

    res.status(200).json(car);
  } catch (error) {
    res.status(500).json({ message: "Internal server error" });
  }
};

export const createCar = async (req, res) => {
  try {
    // TO-DO photos upload
    const {
      gearbox,
      photos,
      price,
      horsePower,
      color,
      name,
      kilo,
      year,
      carModel,
      engineType,
      category
    } = req.body;

    const car = await Car.create({
      gearbox,
      photos,
      price,
      horsePower,
      color,
      name,
      kilo,
      year,
      carModel,
      engineType,
      category
    });

    res.status(201).json({ message: "Car created successfully", car });
  } catch (error) {
    res.status(500).json({ message: "Internal server error" });
  }
};

export const updateCar = async (req, res) => {
   
  try {
     const { carId } = req.params
    const {
      gearbox,
      photos,
      price,
      horsePower,
      color,
      name,
      kilo,
      year,
      carModel,
      engineType,
    } = req.body;

    const car = await Car.findById(carId)

    if (!car) return res.status(404).json({message : "Car not found"})

    car.gearbox = gearbox ?? car.gearbox
    car.price  = price ?? car.price
    car.horsePower = horsePower ?? car.horsePower
    car.color = color ?? car.color
    car.name = name ?? car.name
    car.kilo = kilo ?? car.kilo
    car.year = year ?? car.year
    car.carModel = carModel ?? car.carModel
    car.engineType = engineType ?? car.engineType
    car.photos = photos ?? car.photos 

    await car.save()

    res.status(200).json({message : "Car updated successfully", car})


  } catch (error) {
    res.status(500).json({ message: "Internal server error" });
  }
};

export const deleteCar = async (req, res) => {

    
  try {
    const { carId } = req.params
     await Car.findByIdAndDelete(carId)

    res.status(200).json({message : "Car deleted successfully"})
  } catch (error) {
    res.status(500).json({ message: "Internal server error" });
  }
};
